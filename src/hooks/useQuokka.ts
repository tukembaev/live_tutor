import { useCallback, useEffect, useRef, useState } from 'react'
import { runQuokka } from '../lib/quokka/runQuokka'
import type { QuokkaResult } from '../lib/quokka/types'

type Options = {
  code: string
  enabled: boolean
  /** Only JS-capable tasks (js). ts/react disabled unless allowAny. */
  languageSupported: boolean
  debounceMs?: number
}

export function useQuokka({
  code,
  enabled,
  languageSupported,
  debounceMs = 450,
}: Options) {
  const [result, setResult] = useState<QuokkaResult | null>(null)
  const [running, setRunning] = useState(false)
  const [live, setLive] = useState(true)
  const seq = useRef(0)

  const run = useCallback(async (source: string) => {
    if (!languageSupported) {
      setResult({
        ok: false,
        lines: [],
        variables: [],
        logs: [],
        error: {
          message:
            'Quokka доступен для JS-задач. Для TypeScript/React используй фрагмент на чистом JS.',
        },
        durationMs: 0,
        executedLines: 0,
        totalLines: source.split('\n').length,
      })
      return
    }

    const id = ++seq.current
    setRunning(true)
    try {
      const next = await runQuokka(source)
      if (id !== seq.current) return
      setResult(next)
    } finally {
      if (id === seq.current) setRunning(false)
    }
  }, [languageSupported])

  const runNow = useCallback(() => {
    void run(code)
  }, [code, run])

  useEffect(() => {
    if (!enabled || !live) return
    const timer = window.setTimeout(() => {
      void run(code)
    }, debounceMs)
    return () => window.clearTimeout(timer)
  }, [code, enabled, live, debounceMs, run])

  return {
    result,
    running,
    live,
    setLive,
    runNow,
    clear: () => setResult(null),
  }
}
