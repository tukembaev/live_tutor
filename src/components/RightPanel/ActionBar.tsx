import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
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

      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        {loading && <span className="text-zinc-900">LLM думает…</span>}
        {fromCache && !loading && (
          <span className="text-amber-700">Ответ из кэша сессии</span>
        )}
        {!consoleEnabled && (
          <span>Консоль отключена для ts/react задач</span>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
        <div className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
          Консоль
        </div>
        <pre className="max-h-40 overflow-auto whitespace-pre-wrap font-mono text-xs text-zinc-700">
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
  return (
    <Button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      variant={tone === 'muted' ? 'ghost' : 'outline'}
      size="sm"
    >
      {children}
    </Button>
  )
}
