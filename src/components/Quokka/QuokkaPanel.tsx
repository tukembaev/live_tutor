import { useState } from 'react'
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
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Quokka
          </h2>
          <div className="flex items-center gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={live}
                onChange={(e) => onLiveChange(e.target.checked)}
                className="accent-cyan-500"
              />
              Live Feedback
            </label>
            <button
              type="button"
              onClick={onRun}
              disabled={running || !languageSupported}
              className="rounded-lg border border-cyan-700/50 bg-cyan-950/60 px-3 py-1 text-xs text-cyan-100 transition hover:bg-cyan-900/70 disabled:opacity-40"
            >
              {running ? 'Выполняется…' : 'Run'}
            </button>
          </div>
        </div>
        <p className="text-sm text-slate-400">
          Мгновенные inline-результаты, покрытие строк и Value Explorer — как в
          Quokka.js.
        </p>
      </header>

      {!languageSupported && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-3 text-sm text-amber-100">
          Для этой задачи язык не JS. Quokka запускает код в песочнице как
          JavaScript — переключись на JS-задачу или пиши валидный JS-фрагмент.
        </div>
      )}

      <Legend />

      {result ? <Stats result={result} /> : (
        <p className="text-slate-400">
          Нажми «Quokka» справа или включи Live Feedback — результаты появятся в
          редакторе и здесь.
        </p>
      )}

      {result?.error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-sm text-rose-200">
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
          <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
            Console
          </h3>
          <div className="space-y-1 rounded-xl border border-slate-700/80 bg-slate-950/70 p-3 font-mono text-xs">
            {result.logs.map((log, i) => (
              <div key={`${log.line}-${i}`} className="text-slate-300">
                <span className="text-slate-500">L{log.line}</span>{' '}
                <span className="text-slate-500">[{log.level}]</span> {log.text}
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
    <div className="flex flex-wrap gap-3 text-xs text-slate-400">
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-emerald-500" />
        выполнено
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-slate-500" />
        не исполнялось
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-2 w-2 rounded-sm bg-rose-500" />
        ошибка
      </span>
      <span className="text-slate-500">· серый текст в конце строки — значение</span>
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
      ? 'text-emerald-300'
      : tone === 'err'
        ? 'text-rose-300'
        : 'text-white'
  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3 py-2">
      <div className="text-[0.65rem] uppercase tracking-wide text-slate-500">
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
      <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
        Value Explorer
      </h3>
      <p className="mb-2 text-xs text-slate-500">
        Наведи на переменную в редакторе или раскрой объект ниже.
      </p>
      <div className="space-y-2">
        {variables.map((v) => {
          const isOpen = open === v.name
          return (
            <div
              key={v.name}
              className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950/70"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : v.name)}
                className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-slate-900/80"
              >
                <span>
                  <span className="font-mono text-cyan-200">{v.name}</span>
                  {v.line != null && (
                    <span className="ml-2 text-xs text-slate-500">L{v.line}</span>
                  )}
                </span>
                <span className="truncate font-mono text-xs text-slate-400">
                  {v.preview}
                </span>
              </button>
              {isOpen && (
                <pre className="max-h-56 overflow-auto border-t border-slate-800 bg-black/30 p-3 font-mono text-[0.7rem] leading-5 text-slate-300">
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
      <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
        In-line Results
      </h3>
      <div className="space-y-1.5">
        {withValues.map((line) => (
          <div
            key={line.line}
            className="flex gap-2 rounded-lg border border-slate-800 bg-slate-950/50 px-2.5 py-1.5 font-mono text-xs"
          >
            <span
              className={
                line.coverage === 'error'
                  ? 'text-rose-400'
                  : line.coverage === 'executed'
                    ? 'text-emerald-400'
                    : 'text-slate-500'
              }
            >
              L{line.line}
            </span>
            <span className="min-w-0 flex-1 truncate text-slate-400">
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
    <section className="border-t border-slate-800 pt-4">
      <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
        Возможности
      </h3>
      <ul className="list-none space-y-2 text-[0.9rem] leading-6 text-slate-300">
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">In-line Results</strong> — значения и{' '}
          <code className="text-cyan-200">console.log</code> серым текстом в конце
          строки
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">Coverage</strong> — зелёный / серый /
          красный квадрат у номера строки
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">Value Explorer</strong> — hover по
          переменной или раскрытие объекта в панели
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">Live Feedback</strong> — автозапуск при
          изменении кода (как Pro Quokka)
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">Scratchpad-режим</strong> — быстрые
          эксперименты с <code className="text-cyan-200">.map</code>, regex, датами
        </li>
        <li className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70">
          <strong className="text-slate-100">Inline Errors</strong> — ошибка на строке
          с красным маркером и текстом
        </li>
      </ul>
    </section>
  )
}
