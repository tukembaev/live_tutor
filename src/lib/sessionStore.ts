import { PROMPT_VERSION } from '../llm/promptVersion'

const DRAFT_PREFIX = 'lt:draft:'
const CACHE_PREFIX = 'lt:cache:'

async function sha256(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function getDraftCode(taskId: string): string | null {
  return sessionStorage.getItem(`${DRAFT_PREFIX}${taskId}`)
}

export function setDraftCode(taskId: string, code: string): void {
  sessionStorage.setItem(`${DRAFT_PREFIX}${taskId}`, code)
}

export async function makeCacheKey(
  taskId: string,
  code: string,
  action: string,
): Promise<string> {
  const hash = await sha256(`${taskId}::${action}::${PROMPT_VERSION}::${code}`)
  return `${CACHE_PREFIX}${hash}`
}

export function getCachedResponse(key: string): string | null {
  return sessionStorage.getItem(key)
}

export function setCachedResponse(key: string, value: string): void {
  sessionStorage.setItem(key, value)
}
