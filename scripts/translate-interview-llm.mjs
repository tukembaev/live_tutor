#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const INPUT = process.argv[2]
const OUTPUT = process.argv[3]
const BATCH_SIZE = Number(process.argv[4] ?? 1)
const CHECKPOINT = process.argv[5]

if (!INPUT || !OUTPUT) {
  console.error(
    'Usage: node translate-interview-llm.mjs <input.md> <output.md> [batchSize] [checkpoint.json]',
  )
  process.exit(1)
}

loadEnv(path.join(process.cwd(), '.env.local'))

const apiKey = process.env.VITE_LLM_API_KEY
const baseUrl = process.env.VITE_LLM_BASE_URL?.replace(/\/$/, '')
const model = process.env.VITE_LLM_MODEL

if (!apiKey || !baseUrl || !model) {
  console.error('Missing VITE_LLM_* in .env.local')
  process.exit(1)
}

const source = fs.readFileSync(INPUT, 'utf8')

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    let value = trimmed.slice(idx + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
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
    restored = restored.split(`__CODE_BLOCK_${index}__`).join(block)
  })
  return restored
}

function parseQuestions(markdown) {
  const withoutComments = markdown.replace(/<!--[\s\S]*?-->/g, '')
  const lines = withoutComments.replace(/\r\n/g, '\n').split('\n')
  const headerMatch = markdown.match(/<!--[\s\S]*?-->\n\n?/)
  const header = headerMatch?.[0] ?? ''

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
        answer: [],
      }
      continue
    }

    if (!current) continue
    if (!inFence && /^---+$/.test(trimmed)) continue

    const metaMatch = trimmed.match(/^-(?: id|tags|level):/i)
    if (metaMatch && current.answer.length === 0 && !current.metaStarted) {
      current.meta.push(line)
      continue
    }
    if (trimmed === '' && current.meta.length > 0 && current.answer.length === 0) continue
    current.metaStarted = true
    current.answer.push(line)
  }

  if (current) questions.push(current)
  return { header, category, questions }
}

function splitMeta(question) {
  return {
    meta: question.meta,
    answer: question.answer.join('\n').trim(),
  }
}

async function chat(messages, maxTokens = 8000, attempt = 0) {
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.1,
      max_tokens: maxTokens,
      response_format: { type: 'json_object' },
    }),
  })

  if (response.status === 429 && attempt < 8) {
    const text = await response.text()
    const retryMatch = text.match(/try again in ([0-9.]+)s/i)
    const waitMs = Math.ceil(Number(retryMatch?.[1] ?? 4) * 1000) + 500
    console.log(`  rate limit, wait ${waitMs}ms`)
    await sleep(waitMs)
    return chat(messages, maxTokens, attempt + 1)
  }

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`LLM ${response.status}: ${text.slice(0, 500)}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty LLM response')
  return content
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function buildSmartBatches(items, maxChars = 4200, maxItems = 6) {
  const batches = []
  let current = []
  let size = 0

  for (const item of items) {
    const itemSize = item.titleProtected.length + item.answerProtected.length + 40
    const tooBig = item.answerProtected.length > 2600
    const overflow = current.length > 0 && (size + itemSize > maxChars || current.length >= maxItems)

    if (tooBig) {
      if (current.length) {
        batches.push(current)
        current = []
        size = 0
      }
      batches.push([item])
      continue
    }

    if (overflow) {
      batches.push(current)
      current = [item]
      size = itemSize
      continue
    }

    current.push(item)
    size += itemSize
  }

  if (current.length) batches.push(current)
  return batches
}

async function translateItemsBatch(items) {
  if (items.length === 1 && items[0].answerProtected.length > 2600) {
    const item = items[0]
    const title = await translateField(item.titleProtected, 'title')
    const answer = await translateLongField(item.answerProtected, 'answer')
    return [{ id: item.id, title, answer }]
  }

  const payload = items.map((item) => ({
    id: item.id,
    title: item.titleProtected,
    answer: item.answerProtected,
  }))

  const prompt = `Переведи на русский вопросы и ответы для подготовки к JS-собеседованию.

Правила:
- Верни JSON: {"items":[{"id":"...","title":"...","answer":"..."}]}
- Количество items и id должны совпасть с входом
- НЕ переводи плейсхолдеры __CODE_BLOCK_N__
- Сохраняй markdown
- Техтермины JS можно оставлять на английском

Данные:
${JSON.stringify(payload)}`

  const raw = await chat(
    [
      {
        role: 'system',
        content:
          'Ты переводчик технических материалов по JavaScript. Отвечай только валидным JSON.',
      },
      { role: 'user', content: prompt },
    ],
    7000,
  )

  const parsed = JSON.parse(raw.replace(/,\s*([\]}])/g, '$1'))
  if (!Array.isArray(parsed.items)) throw new Error('Invalid batch translation JSON')
  return parsed.items
}

async function translateField(text, kind) {
  const prompt = `Переведи на русский (${kind}) для JS-собеседования.

Правила:
- Верни JSON: {"text":"..."}
- НЕ переводи плейсхолдеры __CODE_BLOCK_N__
- Сохраняй markdown
- Техтермины JS можно оставлять на английском

Текст:
${JSON.stringify(text)}`

  const raw = await chat(
    [
      {
        role: 'system',
        content: 'Ты переводчик технических материалов по JavaScript. Отвечай только валидным JSON.',
      },
      { role: 'user', content: prompt },
    ],
    kind === 'title' ? 400 : 6000,
  )

  const parsed = JSON.parse(raw.replace(/,\s*([\]}])/g, '$1'))
  if (typeof parsed.text !== 'string') throw new Error(`Invalid ${kind} translation JSON`)
  return parsed.text
}

async function translateLongField(text, kind) {
  const maxChunk = 2800
  if (text.length <= maxChunk) return translateField(text, kind)

  const chunks = []
  let cursor = 0
  while (cursor < text.length) {
    let end = Math.min(cursor + maxChunk, text.length)
    if (end < text.length) {
      const slice = text.slice(cursor, end)
      const lastBreak = Math.max(slice.lastIndexOf('\n\n'), slice.lastIndexOf('\n'))
      if (lastBreak > maxChunk * 0.45) end = cursor + lastBreak
    }
    chunks.push(text.slice(cursor, end))
    cursor = end
  }

  const translated = []
  for (let i = 0; i < chunks.length; i += 1) {
    translated.push(await translateField(chunks[i], `${kind} part ${i + 1}/${chunks.length}`))
    await sleep(2000)
  }
  return translated.join('\n\n')
}

function serializeQuestion(question) {
  return `## ${question.title}

${question.meta.join('\n')}

${question.answer}

---`
}

function serializeFile(header, category, questions) {
  const ruHeader = header.includes('перевод на русский')
    ? header
    : header.replace(
        'Источник: https://github.com/sudheerj/javascript-interview-questions',
        'Источник: https://github.com/sudheerj/javascript-interview-questions (перевод на русский)',
      )

  return `${ruHeader}# ${category}

${questions.map(serializeQuestion).join('\n\n')}
`
}

async function main() {
  const { header, category, questions } = parseQuestions(source)
  const checkpointPath = CHECKPOINT ?? `${OUTPUT}.checkpoint.json`

  let done = []
  if (fs.existsSync(checkpointPath)) {
    done = JSON.parse(fs.readFileSync(checkpointPath, 'utf8'))
    console.log(`Resume: ${done.length}/${questions.length} already translated`)
  }

  const doneIds = new Set(done.map((item) => item.id))
  const pending = questions.filter((question) => {
    const idLine = question.meta.find((line) => line.trim().startsWith('- id:'))
    const id = idLine?.split(':').slice(1).join(':').trim()
    question.parsedId = id ?? question.title
    return !doneIds.has(question.parsedId)
  })

  const prepared = pending.map((question) => {
    const { meta, answer } = splitMeta(question)
    const titleP = protectCode(question.title)
    const answerP = protectCode(answer)
    return {
      id: question.parsedId,
      meta,
      titleProtected: titleP.protectedText,
      answerProtected: answerP.protectedText,
      titleBlocks: titleP.blocks,
      answerBlocks: answerP.blocks,
    }
  })

  const batches = buildSmartBatches(prepared)
  console.log(`Batches: ${batches.length} for ${prepared.length} questions`)

  for (let batchIndex = 0; batchIndex < batches.length; batchIndex += 1) {
    const batch = batches[batchIndex]
    const translatedItems = await translateItemsBatch(batch)
    const byId = new Map(translatedItems.map((item) => [item.id, item]))

    for (const item of batch) {
      const translated = byId.get(item.id)
      if (!translated) throw new Error(`Missing translation for ${item.id}`)

      done.push({
        id: item.id,
        title: restoreCode(translated.title, item.titleBlocks),
        meta: item.meta,
        answer: restoreCode(translated.answer, item.answerBlocks),
      })
    }

    fs.writeFileSync(checkpointPath, JSON.stringify(done, null, 2), 'utf8')
    console.log(
      `Batch ${batchIndex + 1}/${batches.length}: total ${done.length}/${questions.length}`,
    )
    await sleep(1500)
  }

  const order = new Map(
    questions.map((question, index) => {
      const idLine = question.meta.find((line) => line.trim().startsWith('- id:'))
      const id = idLine?.split(':').slice(1).join(':').trim() ?? question.title
      return [id, index]
    }),
  )

  done.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))

  const output = serializeFile(header, 'JavaScript', done)
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true })
  fs.writeFileSync(OUTPUT, output, 'utf8')
  console.log(`Done: ${OUTPUT} (${(output.length / 1024).toFixed(1)} KB)`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
