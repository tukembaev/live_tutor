import type { QuizQuestion } from '../types/quiz'

function shuffleArray<T>(items: readonly T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export function assembleQuiz(
  questions: readonly QuizQuestion[],
  options: { count: number; shuffle: boolean },
): QuizQuestion[] {
  const pool = options.shuffle ? shuffleArray(questions) : [...questions]
  const count = Math.min(Math.max(options.count, 1), pool.length)
  return pool.slice(0, count)
}

export function sameAnswers(expected: readonly string[], actual: readonly string[]): boolean {
  if (expected.length !== actual.length) return false
  const set = new Set(expected)
  return actual.every((value) => set.has(value))
}

export function answersFromForm(
  form: HTMLFormElement,
  name: string,
  multiple: boolean,
): string[] {
  const data = new FormData(form)
  const values = multiple ? data.getAll(name) : [data.get(name)].filter(Boolean)
  return values.map(String).filter((value) => value.length > 0)
}
