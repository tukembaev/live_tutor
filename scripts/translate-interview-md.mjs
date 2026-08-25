#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const INPUT = process.argv[2]
const OUTPUT = process.argv[3]
const DELAY_MS = Number(process.argv[4] ?? 120)

if (!INPUT || !OUTPUT) {
  console.error('Usage: node translate-interview-md.mjs <input.md> <output.md> [delayMs]')
  process.exit(1)
}

const source = fs.readFileSync(INPUT, 'utf8')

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
  if (response.status === 429 && attempt < 10) {
    const waitMs = 2000 + attempt * 1500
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

function parseQuestions(markdown) {
  const withoutComments = markdown.replace(/<!--[\s\S]*?-->/g, '')
  const lines = withoutComments.replace(/\r\n/g, '\n').split('\n')
  const headerEnd = lines.findIndex((line) => line.startsWith('# '))
  const header =
    headerEnd >= 0
      ? markdown.slice(0, markdown.indexOf(lines[headerEnd]))
      : markdown.match(/<!--[\s\S]*?-->\n\n?/)?.[0] ?? ''

  let category = 'JavaScript'
  const questions = []
  let current = null
  let inFence = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (/^```/.test(trimmed)) inFence = !inFence

    if (!inFence && /^#\s+/.test(trimmed) && !trimmed.startsWith('##')) {
      category = trimmed.replace(/^#\s+/, '').trim()
      continue
    }

    if (!inFence && /^##\s+/.test(trimmed)) {
      if (current) questions.push(current)
      current = {
        category,
        title: trimmed.replace(/^##\s+/, '').trim(),
        meta: [],
        body: [],
      }
      continue
    }

    if (!current) continue
    if (!inFence && /^---+$/.test(trimmed)) continue
    current.body.push(line)
  }

  if (current) questions.push(current)
  return { header, questions }
}

function serializeQuestion(question) {
  const body = question.body.join('\n').trimEnd()
  return `## ${question.title}

${body}

---`
}

function serializeFile(header, category, questions) {
  const ruHeader = header
    .replace(
      'Источник: https://github.com/sudheerj/javascript-interview-questions',
      'Источник: https://github.com/sudheerj/javascript-interview-questions (перевод на русский)',
    )
    .replace(/(\d+) вопросов\)/, '$1 вопросов, ru)')

  return `${ruHeader}# ${category}

${questions.map(serializeQuestion).join('\n\n')}
`
}

async function main() {
  const { header, questions } = parseQuestions(source)
  const checkpointPath = `${OUTPUT}.checkpoint.json`

  let done = []
  if (fs.existsSync(checkpointPath)) {
    done = JSON.parse(fs.readFileSync(checkpointPath, 'utf8'))
    console.log(`Resume: ${done.length}/${questions.length}`)
  }

  const doneIds = new Set(done.map((item) => item.id))

  for (let i = 0; i < questions.length; i += 1) {
    const question = questions[i]
    const idLine = question.body.find((line) => line.trim().startsWith('- id:'))
    const id = idLine?.split(':').slice(1).join(':').trim() ?? `q-${i + 1}`
    if (doneIds.has(id)) continue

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
    await sleep(800)
    const ruAnswer = await translateText(answerLines.join('\n').trim())

    done.push({
      id,
      title: ruTitle,
      meta: metaLines,
      answer: ruAnswer,
    })
    doneIds.add(id)

    fs.writeFileSync(checkpointPath, JSON.stringify(done, null, 2), 'utf8')
    if ((done.length) % 5 === 0 || done.length === questions.length) {
      console.log(`Progress: ${done.length}/${questions.length}`)
    }
    await sleep(800)
  }

  const order = new Map(
    questions.map((question, index) => {
      const idLine = question.body.find((line) => line.trim().startsWith('- id:'))
      const id = idLine?.split(':').slice(1).join(':').trim() ?? `q-${index + 1}`
      return [id, index]
    }),
  )

  done.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))

  const output = serializeFile(
    header,
    'JavaScript',
    done.map((item) => ({ ...item, body: [...item.meta, '', item.answer] })),
  )
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true })
  fs.writeFileSync(OUTPUT, output, 'utf8')
  console.log(`Done: ${OUTPUT} (${(output.length / 1024).toFixed(1)} KB)`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
