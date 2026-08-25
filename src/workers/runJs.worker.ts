/// <reference lib="webworker" />

type RunRequest = {
  type: 'run'
  code: string
  requestId: string
}

type RunResponse = {
  type: 'result'
  requestId: string
  logs: string[]
  error?: string
}

self.onmessage = (event: MessageEvent<RunRequest>) => {
  const { code, requestId } = event.data
  const logs: string[] = []

  const push = (level: string, args: unknown[]) => {
    const line = args
      .map((arg) => {
        if (typeof arg === 'string') return arg
        try {
          return JSON.stringify(arg)
        } catch {
          return String(arg)
        }
      })
      .join(' ')
    logs.push(`[${level}] ${line}`)
  }

  const fakeConsole = {
    log: (...args: unknown[]) => push('log', args),
    info: (...args: unknown[]) => push('info', args),
    warn: (...args: unknown[]) => push('warn', args),
    error: (...args: unknown[]) => push('error', args),
  }

  try {
    const fn = new Function('console', `"use strict";\n${code}`)
    fn(fakeConsole)
    const response: RunResponse = { type: 'result', requestId, logs }
    self.postMessage(response)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    const response: RunResponse = {
      type: 'result',
      requestId,
      logs,
      error: message,
    }
    self.postMessage(response)
  }
}

export {}
