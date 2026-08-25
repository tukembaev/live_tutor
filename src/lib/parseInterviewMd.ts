import type { InterviewLevel, InterviewQuestion } from '@/types/interview'

const H1 = /^#\s+(.+)$/
const H2 = /^##\s+(.+)$/
const FENCE = /^```/
const SEPARATOR = /^(?:-{3,}|\*{3,}|_{3,})$/
const META = /^(?:[-*]\s*)?(id|tags|tag|level|lvl|сложность):\s*(.+)$/i

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

function stripComments(markdown: string): string {
  return markdown.replace(/<!--[\s\S]*?-->/g, '')
}

function parseLevel(raw: string): InterviewLevel | null {
  const value = raw.trim().toLowerCase()
  if (/^(junior|jun|easy|легко|начальн)/.test(value)) return 'junior'
  if (/^(middle|mid|medium|средн)/.test(value)) return 'middle'
  if (/^(senior|sen|hard|сложн)/.test(value)) return 'senior'
  return null
}

function parseTags(raw: string): string[] {
  return raw
    .split(/[,;|]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
}

function parseMeta(body: string): {
  id: string | null
  tags: string[]
  level: InterviewLevel | null
  answer: string
} {
  const lines = body.replace(/\r\n/g, '\n').split('\n')
  let cursor = 0
  while (cursor < lines.length && lines[cursor].trim() === '') cursor += 1

  let id: string | null = null
  let tags: string[] = []
  let level: InterviewLevel | null = null

  while (cursor < lines.length) {
    const line = lines[cursor].trim()
    if (line === '') {
      cursor += 1
      continue
    }
    const match = line.match(META)
    if (!match) break
    const key = match[1].toLowerCase()
    const value = match[2].trim()
    if (key === 'id') id = slugify(value) || value
    else if (key === 'tags' || key === 'tag') tags = parseTags(value)
    else if (key === 'level' || key === 'lvl' || key === 'сложность') {
      level = parseLevel(value)
    }
    cursor += 1
  }

  const answer = lines.slice(cursor).join('\n').trim()
  return { id, tags, level, answer }
}

export function parseInterviewMarkdown(markdown: string): InterviewQuestion[] {
  const lines = stripComments(markdown).replace(/\r\n/g, '\n').split('\n')
  const questions: InterviewQuestion[] = []
  const usedIds = new Set<string>()

  let category = 'Общее'
  let title: string | null = null
  let body: string[] = []
  let inFence = false

  function flush() {
    if (!title) {
      body = []
      return
    }

    const meta = parseMeta(body.join('\n'))
    if (!meta.answer && !title) {
      body = []
      title = null
      return
    }

    const base = meta.id || slugify(`${category}-${title}`) || `q-${questions.length + 1}`
    let id = base
    let suffix = 2
    while (usedIds.has(id)) {
      id = `${base}-${suffix}`
      suffix += 1
    }
    usedIds.add(id)

    questions.push({
      id,
      category,
      title,
      answer: meta.answer,
      tags: meta.tags,
      level: meta.level,
    })

    title = null
    body = []
  }

  for (const line of lines) {
    const trimmed = line.trim()
    if (FENCE.test(trimmed)) {
      inFence = !inFence
      if (title) body.push(line)
      continue
    }
    if (inFence) {
      if (title) body.push(line)
      continue
    }

    const heading1 = trimmed.match(H1)
    const heading2 = trimmed.match(H2)
    if (heading1 && !trimmed.startsWith('##')) {
      flush()
      category = heading1[1].trim() || category
      continue
    }
    if (heading2) {
      flush()
      title = heading2[1].trim()
      continue
    }
    if (title && SEPARATOR.test(trimmed)) {
      continue
    }
    if (title) body.push(line)
  }

  flush()
  return questions
}
