#!/usr/bin/env node
import fs from 'node:fs'

const FILE = '/Users/arif/Desktop/live_tutor/javascript-interview-500.md'
const START_ID = 'sudheerj-js-431'
const END_ID = 'sudheerj-js-500'
const DELAY_MS = 800

const source = fs.readFileSync(FILE, 'utf8')

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function protectCode(text) {
  const blocks = []
  const protectedText = text.replace(/```[\s\S]*?```|`[^`\n]+`/g, (match) => {
    const token = `__CODE_${blocks.length}__`
    blocks.push(match)
    return token
  })
  return { protectedText, blocks }
}

function restoreCode(text, blocks) {
  let out = text
  blocks.forEach((b, i) => {
    out = out.replace(`__CODE_${i}__`, b)
  })
  return out
}

async function translateChunk(text, attempt = 0) {
  if (!text.trim()) return text
  const url = new URL('https://translate.googleapis.com/translate_a/single')
  url.searchParams.set('client', 'gtx')
  url.searchParams.set('sl', 'en')
  url.searchParams.set('tl', 'ru')
  url.searchParams.set('dt', 't')
  url.searchParams.set('q', text)
  const res = await fetch(url)
  if (res.status === 429 && attempt < 15) {
    await sleep(3000 + attempt * 2500)
    return translateChunk(text, attempt + 1)
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  return data[0].map((p) => p[0]).join('')
}

async function translateText(text) {
  const { protectedText, blocks } = protectCode(text)
  const max = 2800
  const chunks = []
  for (let i = 0; i < protectedText.length; i += max) {
    chunks.push(protectedText.slice(i, i + max))
  }
  const parts = []
  for (const c of chunks) {
    parts.push(await translateChunk(c))
    await sleep(DELAY_MS)
  }
  return restoreCode(parts.join(''), blocks)
}

function extractRange(markdown) {
  const startRe = new RegExp(`^- id: ${START_ID}\\s*$`, 'm')
  const endRe = new RegExp(`^- id: ${END_ID}\\s*$`, 'm')
  const startMatch = markdown.match(startRe)
  const endMatch = markdown.match(endRe)
  if (!startMatch || !endMatch) throw new Error('IDs not found')
  const startIdx = markdown.lastIndexOf('\n## ', startMatch.index)
  const afterEnd = markdown.indexOf('\n---', endMatch.index)
  const endIdx = afterEnd === -1 ? markdown.length : afterEnd + 5
  return { before: markdown.slice(0, startIdx + 1), section: markdown.slice(startIdx + 1, endIdx), after: markdown.slice(endIdx) }
}

function parseSection(section) {
  const parts = section.split(/\n(?=## )/)
  return parts.map((part) => {
    const lines = part.split('\n')
    const title = lines[0].replace(/^##\s+/, '').trim()
    const body = lines.slice(1)
    const meta = []
    const answer = []
    let mode = 'meta'
    for (const line of body) {
      const t = line.trim()
      if (mode === 'meta' && /^-(?: id|tags|level):/i.test(t)) {
        meta.push(line)
        continue
      }
      if (mode === 'meta' && t === '') continue
      mode = 'answer'
      answer.push(line)
    }
    const id = meta.find((l) => l.trim().startsWith('- id:'))?.split(':').slice(1).join(':').trim()
    return { title, meta, answer, id }
  })
}

function serialize(q) {
  const body = [...q.meta, '', q.answerRu.trimEnd()].join('\n')
  return `## ${q.titleRu}\n\n${body}`
}

async function main() {
  const cp = `${FILE}.cp431-500.json`
  let cache = fs.existsSync(cp) ? JSON.parse(fs.readFileSync(cp, 'utf8')) : {}
  const { before, section, after } = extractRange(source)
  const questions = parseSection(section)
  console.log(`Questions: ${questions.length}`)

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i]
    if (cache[q.id]) {
      console.log(`${i + 1}/${questions.length} skip ${q.id}`)
      continue
    }
    console.log(`${i + 1}/${questions.length} translate ${q.id}`)
    const titleRu = await translateText(q.title)
    await sleep(500)
    const answerRu = await translateText(q.answer.join('\n').trim())
    cache[q.id] = { titleRu, answerRu }
    fs.writeFileSync(cp, JSON.stringify(cache, null, 2))
    await sleep(500)
  }

  const translated = questions.map((q) => ({
    ...q,
    titleRu: cache[q.id].titleRu,
    answerRu: cache[q.id].answerRu,
  }))
  const newSection = translated.map(serialize).join('\n\n---\n\n') + '\n\n---\n'
  fs.writeFileSync(FILE, before + newSection + after, 'utf8')
  console.log(`Done. Last: ${translated.at(-1).titleRu}`)
  console.log(`Count: ${translated.length}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
