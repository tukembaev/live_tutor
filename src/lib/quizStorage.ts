import type { QuizSessionMetrics } from '../types/quiz'

const STORAGE_KEY = 'lt:quiz:sessions'
const MAX_SESSIONS = 20

function isSession(value: unknown): value is QuizSessionMetrics {
  if (!value || typeof value !== 'object') return false
  const session = value as QuizSessionMetrics
  return (
    typeof session.id === 'string' &&
    typeof session.startedAt === 'number' &&
    typeof session.durationMs === 'number' &&
    typeof session.questionCount === 'number' &&
    typeof session.correct === 'number' &&
    typeof session.percent === 'number'
  )
}

export function loadQuizSessions(): QuizSessionMetrics[] {
  if (typeof localStorage === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isSession)
  } catch {
    return []
  }
}

export function saveQuizSession(session: QuizSessionMetrics): QuizSessionMetrics[] {
  const next = [session, ...loadQuizSessions()].slice(0, MAX_SESSIONS)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}
