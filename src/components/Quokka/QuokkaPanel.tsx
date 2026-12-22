import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { QuokkaResult, QuokkaVariable } from '../../lib/quokka/types'

type Props = {
  active: boolean
  running: boolean
  live: boolean
  onLiveChange: (live: boolean) => void
  onRun: () => void
  result: QuokkaResult | null
  languageSupported: boolean
}

export function QuokkaPanel({
  active,
  running,
  live,
  onLiveChange,
  onRun,
  result,
  languageSupported,
}: Props) {
  if (!active) return null

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Quokka
          </h2>
          <div className="flex items-center gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-600">
              <input
                type="checkbox"
                checked={live}
                onChange={(e) => onLiveChange(e.target.checked)}
                className="accent-zinc-900"
              />
              Live Feedback
            </label>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onRun}
              disabled={running || !languageSupported}
            >
              {running ? 'Выполняется…' : 'Run'}
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Мгновенные inline-результаты, покрытие строк и Value Explorer — как в
          Quokka.js.
        </p>
      </header>

      {!languageSupported && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Для этой задачи язык не JS. Quokka запускает код в песочнице как
          JavaScript — переключись на JS-задачу или пиши валидный JS-фрагмент.
        </div>
      )}

      <Legend />

      {result ? <Stats result={result} /> : (
        <p className="text-muted-foreground">
          Нажми «Quokka» справа или включи Live Feedback — результаты появятся в
          редакторе и здесь.
        </p>
      )}

      {result?.error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          <div className="font-semibold">
            Ошибка
            {result.error.line ? ` · строка ${result.error.line}` : ''}
          </div>
          <pre className="mt-1 whitespace-pre-wrap font-mono text-xs">
            {result.error.message}
          </pre>
        </div>
      )}

      {result && result.variables.length > 0 && (
        <ValueExplorer variables={result.variables} />
      )}

      {result && result.logs.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
            Console
          </h3>
          <div className="space-y-1 rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs">
            {result.logs.map((log, i) => (
              <div key={`${log.line}-${i}`} className="text-zinc-700">
                <span className="text-zinc-400">L{log.line}</span>{' '}
                <span className="text-zinc-400">[{log.level}]</span> {log.text}
              </div>
            ))}
          </div>
        </section>
      )}

      {result && (
        <InlineResults result={result} />
      )}

      <FeaturesHelp />
    </div>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-emerald-500" />
        выполнено
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-zinc-400" />
        не исполнялось
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-rose-500" />
        ошибка
      </span>
      <span className="text-zinc-400">· серый текст в конце строки — значение</span>
    </div>
  )
}

function Stats({ result }: { result: QuokkaResult }) {
  const skipped = result.lines.filter((l) => l.coverage === 'skipped').length
  const executed = result.lines.filter((l) => l.coverage === 'executed').length
  const errored = result.lines.filter((l) => l.coverage === 'error').length

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <Stat label="Время" value={`${result.durationMs} мс`} />
      <Stat label="Выполнено" value={String(executed)} tone="ok" />
      <Stat label="Пропущено" value={String(skipped)} />
      <Stat label="Ошибки" value={String(errored)} tone={errored ? 'err' : 'default'} />
    </div>
  )
}

function Stat({
  label,
  value,
  tone = 'default',
}: {
  label: string
  value: string
  tone?: 'default' | 'ok' | 'err'
}) {
  const color =
    tone === 'ok'
      ? 'text-emerald-700'
      : tone === 'err'
        ? 'text-rose-700'
        : 'text-zinc-900'
  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
      <div className="text-[0.65rem] uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className={`text-sm font-semibold ${color}`}>{value}</div>
    </div>
  )
}

function ValueExplorer({ variables }: { variables: QuokkaVariable[] }) {
  const [open, setOpen] = useState<string | null>(variables[0]?.name ?? null)

  return (
    <section>
      <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
        Value Explorer
      </h3>
      <p className="mb-2 text-xs text-muted-foreground">
        Наведи на переменную в редакторе или раскрой объект ниже.
      </p>
      <div className="space-y-2">
        {variables.map((v) => {
          const isOpen = open === v.name
          return (
            <div
              key={v.name}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : v.name)}
                className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-zinc-100"
              >
                <span>
                  <span className="font-mono text-zinc-900">{v.name}</span>
                  {v.line != null && (
                    <span className="ml-2 text-xs text-zinc-400">L{v.line}</span>
                  )}
                </span>
                <span className="truncate font-mono text-xs text-muted-foreground">
                  {v.preview}
                </span>
              </button>
              {isOpen && (
                <pre className="max-h-56 overflow-auto border-t border-zinc-200 bg-white p-3 font-mono text-[0.7rem] leading-5 text-zinc-700">
                  {JSON.stringify(v.value, null, 2)}
                </pre>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

function InlineResults({ result }: { result: QuokkaResult }) {
  const withValues = result.lines.filter(
    (l) => l.preview || l.error || (l.logs && l.logs.length > 0),
  )
  if (withValues.length === 0) return null

  return (
    <section>
      <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
        In-line Results
      </h3>
      <div className="space-y-1.5">
        {withValues.map((line) => (
          <div
            key={line.line}
            className="flex gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs"
          >
            <span
              className={
                line.coverage === 'error'
                  ? 'text-rose-600'
                  : line.coverage === 'executed'
                    ? 'text-emerald-600'
                    : 'text-zinc-400'
              }
            >
              L{line.line}
            </span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">
              {line.error ?? line.preview ?? line.logs?.join(' ')}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeaturesHelp() {
  return (
    <section className="border-t border-zinc-200 pt-4">
      <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
        Возможности
      </h3>
      <ul className="list-none space-y-2 text-[0.9rem] leading-6 text-zinc-700">
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">In-line Results</strong> — значения и{' '}
          <code className="rounded bg-zinc-100 px-1 font-mono text-[0.85em] text-zinc-800">console.log</code> серым текстом в конце
          строки
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">Coverage</strong> — зелёный / серый /
          красный квадрат у номера строки
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">Value Explorer</strong> — hover по
          переменной или раскрытие объекта в панели
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">Live Feedback</strong> — автозапуск при
          изменении кода (как Pro Quokka)
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">Scratchpad-режим</strong> — быстрые
          эксперименты с <code className="rounded bg-zinc-100 px-1 font-mono text-[0.85em] text-zinc-800">.map</code>, regex, датами
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400">
          <strong className="text-zinc-900">Inline Errors</strong> — ошибка на строке
          с красным маркером и текстом
        </li>
      </ul>
    </section>
  )
}
