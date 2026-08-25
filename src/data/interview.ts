import interviewMd from '../../javascript-interview-500.md?raw'
import { parseInterviewMarkdown } from '@/lib/parseInterviewMd'

export const interviewQuestions = parseInterviewMarkdown(interviewMd)

const searchHaystackById = new Map(
  interviewQuestions.map((question) => [
    question.id,
    [question.title, question.answer, question.category, ...question.tags]
      .join('\n')
      .toLowerCase(),
  ]),
)

export function interviewMatchesQuery(id: string, needle: string): boolean {
  if (!needle) return true
  return searchHaystackById.get(id)?.includes(needle) ?? false
}
