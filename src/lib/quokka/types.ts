export type CoverageStatus = 'executed' | 'skipped' | 'error'

export type QuokkaLineResult = {
  line: number
  coverage: CoverageStatus
  /** Compact inline preview (shown at end of line) */
  preview?: string
  /** Full serialized value for Value Explorer */
  value?: unknown
  /** console.* outputs attached to this line */
  logs?: string[]
  error?: string
}

export type QuokkaVariable = {
  name: string
  preview: string
  value: unknown
  line?: number
}

export type QuokkaResult = {
  ok: boolean
  lines: QuokkaLineResult[]
  variables: QuokkaVariable[]
  logs: Array<{ line: number; level: string; text: string }>
  error?: { message: string; line?: number }
  durationMs: number
  executedLines: number
  totalLines: number
}
