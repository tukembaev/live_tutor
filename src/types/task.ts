export type TaskCategory = 'fundamentals' | 'easy' | 'medium' | 'hard'
export type TaskLanguage = 'js' | 'ts' | 'react'

export interface TaskExample {
  input: string
  output: string
  explanation?: string
}

export interface TaskRubric {
  mustHave: string[]
  failIf: string[]
  edgeCases: string[]
}

export interface Task {
  id: string
  title: string
  category: TaskCategory
  language: TaskLanguage
  pattern: string
  statement: string
  examples: TaskExample[]
  constraints: string[]
  starterCode: string
  rubric: TaskRubric
  teacherFocus: string[]
  consoleEnabled: boolean
}

export type HintLevel = 'light' | 'medium' | 'strong'
export type EvaluateMode = 'quick' | 'detailed'

export type InlineVerdict = 'OK' | 'Лучше иначе' | 'Бесполезно' | 'Ошибка'

export interface InlineComment {
  line: number
  verdict: InlineVerdict
  comment: string
}

export interface EvaluateResult {
  pass: boolean
  score: number
  missedEdgeCases: string[]
  issues: string[]
  summary: string
}
