import type { ReactNode } from 'react'
import type { HintLevel } from '../../types/task'

type Props = {
  loading: boolean
  consoleEnabled: boolean
  quokkaEnabled: boolean
  quokkaRunning: boolean
  fromCache: boolean
  error: string | null
  consoleOutput: string
  onInline: () => void
  onTeacher: () => void
  onHint: (level: HintLevel) => void
  onEvaluateQuick: () => void
  onEvaluateDetailed: () => void
  onConsole: () => void
  onQuokka: () => void
  onReset: () => void
}

export function ActionBar({
  loading,
  consoleEnabled,
  quokkaEnabled,
  quokkaRunning,
  fromCache,
  error,
  consoleOutput,
  onInline,
  onTeacher,
  onHint,
  onEvaluateQuick,
  onEvaluateDetailed,
  onConsole,
  onQuokka,
  onReset,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <ActionButton disabled={loading} onClick={onInline}>
          Inline
        </ActionButton>
        <ActionButton disabled={loading} onClick={onTeacher}>
          Учитель
        </ActionButton>
        <ActionButton disabled={loading} onClick={() => onHint('light')}>
          Подсказка: лёгкая
        </ActionButton>
        <ActionButton disabled={loading} onClick={() => onHint('medium')}>
          Подсказка: средняя
        </ActionButton>
        <ActionButton disabled={loading} onClick={() => onHint('strong')}>
          Подсказка: сильная
        </ActionButton>
        <ActionButton disabled={loading} onClick={onEvaluateQuick}>
          Оценить быстро
        </ActionButton>
        <ActionButton disabled={loading} onClick={onEvaluateDetailed}>
          Оценить подробно
        </ActionButton>
        <ActionButton
          disabled={loading || !consoleEnabled}
          onClick={onConsole}
          title={
            consoleEnabled
              ? 'Запустить JS-код'
              : 'Консоль доступна только для JS-задач'
          }
        >
          Консоль
        </ActionButton>
        <ActionButton
          disabled={loading || quokkaRunning || !quokkaEnabled}
          onClick={onQuokka}
          title={
            quokkaEnabled
              ? 'Live Quokka: inline results, coverage, Value Explorer'
              : 'Quokka доступен для JS-задач'
          }
        >
          Quokka
        </ActionButton>
        <ActionButton disabled={loading} onClick={onReset} tone="muted">
          Сбросить код
        </ActionButton>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
        {loading && <span className="text-cyan-300">LLM думает…</span>}
        {fromCache && !loading && (
          <span className="text-amber-300">Ответ из кэша сессии</span>
        )}
        {!consoleEnabled && (
          <span>Консоль отключена для ts/react задач</span>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-700 bg-slate-950 p-3">
        <div className="mb-2 text-xs uppercase tracking-wide text-slate-400">
          Консоль
        </div>
        <pre className="max-h-40 overflow-auto whitespace-pre-wrap font-mono text-xs text-slate-200">
          {consoleOutput || 'Здесь появится вывод console.log после запуска.'}
        </pre>
      </div>
    </div>
  )
}

function ActionButton({
  children,
  onClick,
  disabled,
  title,
  tone = 'default',
}: {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
  title?: string
  tone?: 'default' | 'muted'
}) {
  const styles =
    tone === 'muted'
      ? 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
      : 'border-cyan-700/50 bg-cyan-950/60 text-cyan-100 hover:bg-cyan-900/70'

  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${styles}`}
    >
      {children}
    </button>
  )
}
