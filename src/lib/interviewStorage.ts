import type { InterviewProgressMap, InterviewStatus } from '@/types/interview'

const STORAGE_KEY = 'lt:interview:progress'

export function loadInterviewProgress(): InterviewProgressMap {
  if (typeof localStorage === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const next: InterviewProgressMap = {}
    for (const [id, status] of Object.entries(parsed as Record<string, unknown>)) {
      if (status === 'again' || status === 'learning' || status === 'known') {
        next[id] = status
      }
    }
    return next
  } catch {
    return {}
  }
}

export function saveInterviewProgress(progress: InterviewProgressMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function statusOf(
  progress: InterviewProgressMap,
  id: string,
): InterviewStatus {
  return progress[id] ?? 'new'
}
