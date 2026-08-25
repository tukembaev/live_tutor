#!/usr/bin/env node
import fs from 'node:fs'

const FILE = process.argv[2] || '/Users/arif/Desktop/live_tutor/javascript-interview-500.md'
const START_ID = process.argv[3] || 'sudheerj-js-431'
const END_ID = process.argv[4] || 'sudheerj-js-500'
const DELAY_MS = Number(process.argv[5] ?? 150)

const source = fs.readFileSync(FILE, 'utf8')

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function protectCode(text) {
  const blocks = []
  const protectedText = text.replace(/```[\s\S]*?```|`[^`\n]+`/g, (match) => {
    const token = `__CODE_BLOCK_${blocks.length}__`
    blocks.push(match)
    return token
  })
  return { protectedText, blocks }
}

function restoreCode(text, blocks) {
  let restored = text
  blocks.forEach((block, index) => {
    restored = restored.replace(`__CODE_BLOCK_${index}__`, block)
  })
  return restored
}

async function translateChunk(text, attempt = 0) {
  if (!text.trim()) return text

  const url = new URL('https://translate.googleapis.com/translate_a/single')
  url.searchParams.set('client', 'gtx')
  url.searchParams.set('sl', 'en')
  url.searchParams.set('tl', 'ru')
  url.searchParams.set('dt', 't')
  url.searchParams.set('q', text)

  const response = await fetch(url)
  if (response.status === 429 && attempt < 12) {
    const waitMs = 2500 + attempt * 2000
    console.log(`  google 429, wait ${waitMs}ms`)
    await sleep(waitMs)
    return translateChunk(text, attempt + 1)
  }
  if (!response.ok) {
    throw new Error(`Translate HTTP ${response.status}`)
  }

  const data = await response.json()
  return data[0].map((part) => part[0]).join('')
}

async function translateText(text, maxChunk = 3500) {
  const { protectedText, blocks } = protectCode(text)
  const chunks = []
  let cursor = 0

  while (cursor < protectedText.length) {
    let end = Math.min(cursor + maxChunk, protectedText.length)
    if (end < protectedText.length) {
      const slice = protectedText.slice(cursor, end)
      const lastBreak = Math.max(slice.lastIndexOf('\n\n'), slice.lastIndexOf('. '))
      if (lastBreak > maxChunk * 0.5) end = cursor + lastBreak + 1
    }
    chunks.push(protectedText.slice(cursor, end))
    cursor = end
  }

  const translated = []
  for (const chunk of chunks) {
    translated.push(await translateChunk(chunk))
    await sleep(DELAY_MS)
  }

  return restoreCode(translated.join(''), blocks)
}

function parseQuestionsInRange(markdown, startId, endId) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const questions = []
  let current = null
  let inFence = false
  let inRange = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (/^```/.test(trimmed)) inFence = !inFence

    if (!inFence && /^##\s+/.test(trimmed)) {
      if (current) questions.push(current)
      current = {
        title: trimmed.replace(/^##\s+/, '').trim(),
        body: [],
      }
      continue
    }

    if (!current) continue
    if (!inFence && /^---+$/.test(trimmed)) {
      const idLine = current.body.find((l) => l.trim().startsWith('- id:'))
      const id = idLine?.split(':').slice(1).join(':').trim()
      if (id === endId) {
        questions.push(current)
        return questions
      }
      continue
    }

    const idMatch = line.trim().match(/^- id:\s*(.+)$/)
    if (idMatch) {
      const id = idMatch[1].trim()
      if (id === startId) inRange = true
      if (!inRange) {
        current = null
        continue
      }
    }

    if (inRange) current.body.push(line)
  }

  if (current && inRange) questions.push(current)
  return questions
}

function serializeQuestion(title, bodyLines) {
  const body = bodyLines.join('\n').trimEnd()
  return `## ${title}\n\n${body}\n\n---`
}

function getQuestionId(bodyLines) {
  const idLine = bodyLines.find((line) => line.trim().startsWith('- id:'))
  return idLine?.split(':').slice(1).join(':').trim() ?? ''
}

async function main() {
  const checkpointPath = `${FILE}.range-${START_ID}-${END_ID}.checkpoint.json`
  let done = {}
  if (fs.existsSync(checkpointPath)) {
    done = JSON.parse(fs.readFileSync(checkpointPath, 'utf8'))
    console.log(`Resume: ${Object.keys(done).length} questions`)
  }

  const questions = parseQuestionsInRange(source, START_ID, END_ID)
  console.log(`Found ${questions.length} questions (${START_ID} .. ${END_ID})`)

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i]
    const id = getQuestionId(question.body)
    if (done[id]) {
      console.log(`Skip ${id} (cached)`)
      continue
    }

    console.log(`Translating ${i + 1}/${questions.length}: ${id}`)

    const metaLines = []
    const answerLines = []
    let mode = 'meta'

    for (const line of question.body) {
      const trimmed = line.trim()
      if (mode === 'meta' && /^-(?: id|tags|level):/i.test(trimmed)) {
        metaLines.push(line)
        continue
      }
      if (mode === 'meta' && trimmed === '') continue
      mode = 'answer'
      answerLines.push(line)
    }

    const ruTitle = await translateText(question.title)
    await sleep(400)
    const ruAnswer = await translateText(answerLines.join('\n').trim())

    done[id] = {
      originalTitle: question.title,
      title: ruTitle,
      serialized: serializeQuestion(ruTitle, [...metaLines, '', ruAnswer]),
    }

    fs.writeFileSync(checkpointPath, JSON.stringify(done, null, 2), 'utf8')
    await sleep(400)
  }

  // Splice into file
  let updated = source
  const ordered = questions.map((q) => done[getQuestionId(q.body)]).filter(Boolean)

  if (ordered.length !== questions.length) {
    throw new Error(`Missing translations: ${ordered.length}/${questions.length}`)
  }

  const firstOriginal = ordered[0].originalTitle
  const lastId = getQuestionId(questions[questions.length - 1].body)
  const startMarker = `## ${firstOriginal}`
  const startIdx = updated.indexOf(startMarker)
  if (startIdx === -1) throw new Error(`Start marker not found: ${firstOriginal}`)

  const endPattern = new RegExp(`- id: ${lastId}[\\s\\S]*?\\n---\\s*$`)
  const tail = updated.slice(startIdx)
  const endMatch = tail.match(endPattern)
  if (!endMatch) throw new Error(`End section not found for ${lastId}`)

  const endIdx = startIdx + endMatch.index + endMatch[0].length
  const replacement = ordered.map((item) => item.serialized).join('\n\n') + '\n'
  updated = updated.slice(0, startIdx) + replacement + updated.slice(endIdx)

  fs.writeFileSync(FILE, updated, 'utf8')
  console.log(`Updated ${FILE}`)
  console.log(`Last title: ${ordered[ordered.length - 1].title}`)
  console.log(`Count: ${ordered.length}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
