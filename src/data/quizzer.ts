import quizzerMd from '../../quizzer.md?raw'
import type { QuizQuestion } from '../types/quiz'

const QUESTION_HEADER = /^######\s+(\d+)\.\s*(.*)$/
const CHOICE_LINE = /^- ([A-Z]):\s*(.*)$/
const ANSWER_LINE = /####\s*Ответ:\s*(.+)/i

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
}

function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<\/div>/gi, '\n')
      .replace(/<img[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function parseCorrect(raw: string): string[] {
  const letters = raw
    .replace(/[.,;:]/g, ' ')
    .split(/\s*(?:,|и|and|&)\s*|\s+/i)
    .map((part) => part.trim().toUpperCase())
    .filter((part) => /^[A-Z]$/.test(part))

  return [...new Set(letters)]
}

function parseBlock(id: number, title: string, raw: string): QuizQuestion | null {
  const lines = raw.split('\n')
  let inFence = false
  const choiceStarts: number[] = []
  const choices: QuizQuestion['choices'] = []

  lines.forEach((line, index) => {
    if (line.trim().startsWith('```')) {
      inFence = !inFence
      return
    }
    if (inFence) return
    const match = line.match(CHOICE_LINE)
    if (match) {
      if (choiceStarts.length === 0 || choiceStarts[choiceStarts.length - 1] !== index) {
        choiceStarts.push(index)
      }
      choices.push({ value: match[1], label: htmlToText(match[2]) })
    }
  })

  if (choices.length === 0) return null

  const body = lines.slice(0, choiceStarts[0]).join('\n').trim()
  const answerMatch = raw.match(ANSWER_LINE)
  const correct = answerMatch ? parseCorrect(answerMatch[1]) : []
  const explanationSource = raw.split(/<details[\s\S]*?<summary>[\s\S]*?<\/summary>/i)[1] ?? ''
  const explanation = htmlToText(
    explanationSource.replace(ANSWER_LINE, '').replace(/<\/details>/i, ''),
  )

  return {
    id,
    title: title.trim() || `Вопрос ${id}`,
    body,
    choices,
    correct,
    multiple: correct.length > 1,
    explanation,
  }
}

export function parseQuizzerMarkdown(markdown: string): QuizQuestion[] {
  const lines = markdown.split('\n')
  const questions: QuizQuestion[] = []
  let index = 0

  while (index < lines.length) {
    const header = lines[index].match(QUESTION_HEADER)
    if (!header) {
      index += 1
      continue
    }

    const id = Number(header[1])
    const title = header[2]
    index += 1
    const block: string[] = []
    while (index < lines.length && !QUESTION_HEADER.test(lines[index])) {
      block.push(lines[index])
      index += 1
    }

    const parsed = parseBlock(id, title, block.join('\n'))
    if (parsed) questions.push(parsed)
  }

  return questions
}

export const quizQuestions: QuizQuestion[] = parseQuizzerMarkdown(quizzerMd)
