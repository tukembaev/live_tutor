import type { EvaluateResult, InlineComment, Task } from '../../types/task'
import type { QuokkaResult } from '../../lib/quokka/types'
import { MarkdownContent } from '../Markdown/MarkdownContent'
import { QuokkaPanel } from '../Quokka/QuokkaPanel'

export type Tab =
  | 'statement'
  | 'teacher'
  | 'hints'
  | 'evaluate'
  | 'inline'
  | 'quokka'

type Props = {
  task: Task
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  teacherText: string | null
  hintText: string | null
  evaluateResult: EvaluateResult | null
  inlineComments: InlineComment[] | null
  rawPanel: string | null
  quokka: {
    result: QuokkaResult | null
    running: boolean
    live: boolean
    onLiveChange: (live: boolean) => void
    onRun: () => void
    languageSupported: boolean
  }
}

const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'statement', label: 'Условие' },
  { id: 'teacher', label: 'Учитель' },
  { id: 'hints', label: 'Подсказки' },
  { id: 'inline', label: 'Inline' },
  { id: 'evaluate', label: 'Оценка' },
  { id: 'quokka', label: 'Quokka' },
]

export function LeftPanel({
  task,
  activeTab,
  onTabChange,
  teacherText,
  hintText,
  evaluateResult,
  inlineComments,
  rawPanel,
  quokka,
}: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-slate-700/80 bg-slate-900/50">
      <div className="flex flex-wrap gap-1 border-b border-slate-700 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-sm transition ${
              activeTab === tab.id
                ? 'bg-cyan-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm leading-6 text-slate-200">
        {activeTab === 'statement' && <StatementView task={task} />}
        {activeTab === 'teacher' && (
          <EmptyOrMarkdown
            text={teacherText ?? rawPanel}
            empty="Нажми «Учитель», чтобы получить разбор паттерна."
          />
        )}
        {activeTab === 'hints' && (
          <EmptyOrMarkdown
            text={hintText ?? rawPanel}
            empty="Выбери уровень подсказки справа."
          />
        )}
        {activeTab === 'inline' && (
          <InlineView comments={inlineComments} />
        )}
        {activeTab === 'evaluate' && (
          <EvaluateView result={evaluateResult} />
        )}
        {activeTab === 'quokka' && (
          <QuokkaPanel
            active
            running={quokka.running}
            live={quokka.live}
            onLiveChange={quokka.onLiveChange}
            onRun={quokka.onRun}
            result={quokka.result}
            languageSupported={quokka.languageSupported}
          />
        )}
      </div>
    </div>
  )
}

function StatementView({ task }: { task: Task }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-white">
          {task.title}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          {task.category} · {task.language} · {task.pattern}
        </p>
      </div>

      <MarkdownContent content={task.statement} />

      <section>
        <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
          Примеры
        </h3>
        <div className="space-y-2">
          {task.examples.map((example, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-3"
            >
              <p className="text-[0.925rem] leading-7">
                <span className="font-semibold text-amber-200/90">Вход:</span>{' '}
                <code className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[0.82em] text-cyan-200">
                  {example.input}
                </code>
              </p>
              <p className="text-[0.925rem] leading-7">
                <span className="font-semibold text-amber-200/90">Выход:</span>{' '}
                <code className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[0.82em] text-cyan-200">
                  {example.output}
                </code>
              </p>
              {example.explanation && (
                <p className="mt-1 text-[0.9rem] italic leading-6 text-cyan-300/80">
                  {example.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {task.constraints.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
            Ограничения
          </h3>
          <ul className="list-none space-y-1.5">
            {task.constraints.map((item) => (
              <li
                key={item}
                className="relative pl-4 text-[0.925rem] leading-7 text-slate-300 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
          На что смотреть
        </h3>
        <ul className="list-none space-y-1.5">
          {task.teacherFocus.map((item) => (
            <li
              key={item}
              className="relative pl-4 text-[0.925rem] leading-7 text-slate-300 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70"
            >
              <strong className="font-semibold text-amber-200/90">{item}</strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function EmptyOrMarkdown({
  text,
  empty,
}: {
  text: string | null
  empty: string
}) {
  if (!text) {
    return <p className="text-slate-400">{empty}</p>
  }
  return <MarkdownContent content={text} />
}

function InlineView({ comments }: { comments: InlineComment[] | null }) {
  if (!comments) {
    return (
      <p className="text-slate-400">
        Нажми «Inline», чтобы получить построчные комментарии.
      </p>
    )
  }

  if (comments.length === 0) {
    return <p className="text-slate-400">LLM не нашёл значимых строк.</p>
  }

  return (
    <div className="space-y-2">
      {comments.map((item, index) => (
        <div
          key={`${item.line}-${index}`}
          className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-3"
        >
          <div className="mb-1 flex items-center gap-2">
            <span className="text-xs text-slate-400">строка {item.line}</span>
            <VerdictBadge verdict={item.verdict} />
          </div>
          <MarkdownContent content={item.comment} />
        </div>
      ))}
    </div>
  )
}

function EvaluateView({ result }: { result: EvaluateResult | null }) {
  if (!result) {
    return (
      <p className="text-slate-400">
        Нажми «Оценить быстро» или «Оценить подробно».
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border p-3 ${
          result.pass
            ? 'border-emerald-500/50 bg-emerald-950/40'
            : 'border-rose-500/50 bg-rose-950/40'
        }`}
      >
        <p className="text-lg font-semibold">
          {result.pass ? 'PASS' : 'FAIL'} · {result.score}/100
        </p>
        <div className="mt-1">
          <MarkdownContent content={result.summary} />
        </div>
      </div>

      {result.issues.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
            Проблемы
          </h3>
          <ul className="list-none space-y-1.5">
            {result.issues.map((issue) => (
              <li
                key={issue}
                className="relative pl-4 text-[0.925rem] leading-7 text-slate-300 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-rose-400/70"
              >
                <MarkdownContent content={issue} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {result.missedEdgeCases.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-cyan-100/95">
            Пропущенные edge cases
          </h3>
          <ul className="list-none space-y-1.5">
            {result.missedEdgeCases.map((item) => (
              <li
                key={item}
                className="relative rounded-lg border-l-[3px] border-amber-400/60 bg-amber-400/5 py-1.5 pl-3 text-[0.9rem] leading-6 text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function VerdictBadge({ verdict }: { verdict: InlineComment['verdict'] }) {
  const colors: Record<InlineComment['verdict'], string> = {
    OK: 'border-emerald-500/40 text-emerald-300',
    'Лучше иначе': 'border-amber-500/40 text-amber-300',
    Бесполезно: 'border-slate-500/40 text-slate-300',
    Ошибка: 'border-rose-500/40 text-rose-300',
  }
  return (
    <span className={`rounded-full border px-2 py-0.5 text-xs ${colors[verdict]}`}>
      {verdict}
    </span>
  )
}
