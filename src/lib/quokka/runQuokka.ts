import { instrumentQuokkaCode, QUOKKA_RUNTIME } from './instrument'
import type {
  CoverageStatus,
  QuokkaLineResult,
  QuokkaResult,
  QuokkaVariable,
} from './types'

type WorkerResponse = {
  type: 'result'
  requestId: string
  ok: boolean
  cover: number[]
  values: Record<string, { preview: string; value: unknown }>
  vars: Record<string, { preview: string; value: unknown; line?: number }>
  logs: Array<{ line: number; level: string; text: string }>
  error?: string
  errorLine?: number
  durationMs: number
  lineCount: number
}

function buildLineResults(
  source: string,
  data: WorkerResponse,
): QuokkaLineResult[] {
  const sourceLines = source.split('\n')
  const total = sourceLines.length
  const covered = new Set(data.cover)
  const logsByLine = new Map<number, string[]>()

  for (const log of data.logs) {
    if (!log.line) continue
    const list = logsByLine.get(log.line) ?? []
    list.push(`[${log.level}] ${log.text}`)
    logsByLine.set(log.line, list)
  }

  const lines: QuokkaLineResult[] = []
  for (let line = 1; line <= total; line++) {
    const raw = sourceLines[line - 1] ?? ''
    const trimmed = raw.trim()
    if (!trimmed || trimmed.startsWith('//')) continue

    let coverage: CoverageStatus = covered.has(line) ? 'executed' : 'skipped'
    if (data.errorLine === line) coverage = 'error'

    const captured = data.values[String(line)]
    const logs = logsByLine.get(line)

    lines.push({
      line,
      coverage,
      preview: captured?.preview,
      value: captured?.value,
      logs,
      error: data.errorLine === line ? data.error : undefined,
    })
  }

  // Ensure error line exists even if skipped earlier
  if (data.errorLine && !lines.some((l) => l.line === data.errorLine)) {
    lines.push({
      line: data.errorLine,
      coverage: 'error',
      error: data.error,
    })
  }

  return lines.sort((a, b) => a.line - b.line)
}

function buildVariables(data: WorkerResponse): QuokkaVariable[] {
  return Object.entries(data.vars ?? {}).map(([name, info]) => ({
    name,
    preview: info.preview,
    value: info.value,
    line: info.line,
  }))
}

export async function runQuokka(
  code: string,
  timeoutMs = 3000,
): Promise<QuokkaResult> {
  const { code: instrumented, lineCount } = instrumentQuokkaCode(code)
  const worker = new Worker(
    new URL('../../workers/quokka.worker.ts', import.meta.url),
    { type: 'module' },
  )
  const requestId = crypto.randomUUID()

  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      worker.terminate()
      resolve({
        ok: false,
        lines: [],
        variables: [],
        logs: [],
        error: { message: `Таймаут выполнения (${timeoutMs} мс)` },
        durationMs: timeoutMs,
        executedLines: 0,
        totalLines: lineCount,
      })
    }, timeoutMs)

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      if (event.data?.requestId !== requestId) return
      window.clearTimeout(timer)
      worker.terminate()

      const data = event.data
      const lines = buildLineResults(code, data)
      const variables = buildVariables(data)

      resolve({
        ok: data.ok,
        lines,
        variables,
        logs: data.logs.filter((l) => l.line > 0),
        error: data.error
          ? { message: data.error, line: data.errorLine }
          : undefined,
        durationMs: data.durationMs,
        executedLines: data.cover.length,
        totalLines: lineCount,
      })
    }

    worker.onerror = (err) => {
      window.clearTimeout(timer)
      worker.terminate()
      resolve({
        ok: false,
        lines: [],
        variables: [],
        logs: [],
        error: { message: err.message || 'Ошибка Quokka worker' },
        durationMs: 0,
        executedLines: 0,
        totalLines: lineCount,
      })
    }

    worker.postMessage({
      type: 'run',
      requestId,
      runtime: QUOKKA_RUNTIME,
      instrumented,
      lineCount,
    })
  })
}
