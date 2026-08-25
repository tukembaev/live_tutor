export async function runJsInWorker(
  code: string,
  timeoutMs = 3000,
): Promise<{ logs: string[]; error?: string }> {
  const worker = new Worker(new URL('../workers/runJs.worker.ts', import.meta.url), {
    type: 'module',
  })

  const requestId = crypto.randomUUID()

  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      worker.terminate()
      resolve({ logs: [], error: `Таймаут выполнения (${timeoutMs} мс)` })
    }, timeoutMs)

    worker.onmessage = (event: MessageEvent) => {
      if (event.data?.requestId !== requestId) return
      window.clearTimeout(timer)
      worker.terminate()
      resolve({
        logs: event.data.logs ?? [],
        error: event.data.error,
      })
    }

    worker.onerror = (err) => {
      window.clearTimeout(timer)
      worker.terminate()
      resolve({ logs: [], error: err.message || 'Ошибка Web Worker' })
    }

    worker.postMessage({ type: 'run', code, requestId })
  })
}
