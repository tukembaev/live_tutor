import { useCallback, useEffect, useState } from 'react'
import { getDraftCode, setDraftCode } from '../lib/sessionStore'

export function useSessionDraft(taskId: string, starterCode: string) {
  const [code, setCode] = useState(() => getDraftCode(taskId) ?? starterCode)

  useEffect(() => {
    setCode(getDraftCode(taskId) ?? starterCode)
  }, [taskId, starterCode])

  useEffect(() => {
    setDraftCode(taskId, code)
  }, [taskId, code])

  const resetToStarter = useCallback(() => {
    setCode(starterCode)
    setDraftCode(taskId, starterCode)
  }, [starterCode, taskId])

  return { code, setCode, resetToStarter }
}
