export type QuizChoice = {
  value: string
  label: string
}

export type QuizQuestion = {
  id: number
  title: string
  body: string
  choices: QuizChoice[]
  correct: string[]
  multiple: boolean
  explanation: string
}

export type QuizMode = 'practice' | 'exam'
export type QuizReveal = 'immediate' | 'end'

export type QuizSettings = {
  mode: QuizMode
  questionCount: number
  shuffled: boolean
  reveal: QuizReveal
}

export type QuizSessionMetrics = {
  id: string
  startedAt: number
  durationMs: number
  mode: QuizMode
  questionCount: number
  shuffled: boolean
  reveal: QuizReveal
  correct: number
  wrong: number
  skipped: number
  percent: number
}
