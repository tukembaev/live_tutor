/// <reference lib="webworker" />

type QuokkaRequest = {
  type: 'run'
  requestId: string
  runtime: string
  instrumented: string
  lineCount: number
}

type LineValue = { preview: string; value: unknown }

type QuokkaResponse = {
  type: 'result'
  requestId: string
  ok: boolean
  cover: number[]
  values: Record<string, LineValue>
  vars: Record<string, { preview: string; value: unknown; line?: number }>
  logs: Array<{ line: number; level: string; text: string }>
  error?: string
  errorLine?: number
  durationMs: number
  lineCount: number
}

self.onmessage = (event: MessageEvent<QuokkaRequest>) => {
  const { requestId, runtime, instrumented, lineCount } = event.data
  const started = Date.now()

  try {
    // Returns full Quokka state even on runtime errors (no rethrow).
    const runner = new Function(
      `${runtime}
const __q = __qCreate();
try {
${instrumented}
  return {
    ok: true,
    cover: Array.from(__q.cover),
    values: __q.values,
    vars: __q.vars,
    logs: __q.logs,
    error: null,
    errorLine: null,
  };
} catch (err) {
  var last = 0;
  __q.cover.forEach(function (n) { if (n > last) last = n; });
  var message = err && err.message ? err.message : String(err);
  return {
    ok: false,
    cover: Array.from(__q.cover),
    values: __q.values,
    vars: __q.vars,
    logs: __q.logs,
    error: message,
    errorLine: last || null,
  };
}
`,
    )

    const result = runner() as {
      ok: boolean
      cover: number[]
      values: Record<string, LineValue>
      vars: Record<string, { preview: string; value: unknown; line?: number }>
      logs: Array<{ line: number; level: string; text: string }>
      error: string | null
      errorLine: number | null
    }

    const response: QuokkaResponse = {
      type: 'result',
      requestId,
      ok: result.ok,
      cover: result.cover ?? [],
      values: result.values ?? {},
      vars: result.vars ?? {},
      logs: result.logs ?? [],
      error: result.error ?? undefined,
      errorLine: result.errorLine ?? undefined,
      durationMs: Date.now() - started,
      lineCount,
    }
    self.postMessage(response)
  } catch (error) {
    // Syntax / compile errors before execution
    const message = error instanceof Error ? error.message : String(error)
    const response: QuokkaResponse = {
      type: 'result',
      requestId,
      ok: false,
      cover: [],
      values: {},
      vars: {},
      logs: [],
      error: message,
      durationMs: Date.now() - started,
      lineCount,
    }
    self.postMessage(response)
  }
}

export {}
