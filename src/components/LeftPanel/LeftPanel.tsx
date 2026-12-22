import type { EvaluateResult, InlineComment, Task } from '../../types/task'
import type { QuokkaResult } from '../../lib/quokka/types'
import { Badge } from '@/components/ui/badge'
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
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex flex-wrap gap-1 border-b border-zinc-200 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-sm transition ${
              activeTab === tab.id
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm leading-6 text-zinc-700">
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
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
          {task.title}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {task.category} · {task.language} · {task.pattern}
        </p>
      </div>

      <MarkdownContent content={task.statement} tone="light" />

      <section>
        <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
          Примеры
        </h3>
        <div className="space-y-2">
          {task.examples.map((example, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
            >
              <p className="text-[0.925rem] leading-7">
                <span className="font-semibold text-zinc-900">Вход:</span>{' '}
                <code className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.82em] text-zinc-800">
                  {example.input}
                </code>
              </p>
              <p className="text-[0.925rem] leading-7">
                <span className="font-semibold text-zinc-900">Выход:</span>{' '}
                <code className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.82em] text-zinc-800">
                  {example.output}
                </code>
              </p>
              {example.explanation && (
                <p className="mt-1 text-[0.9rem] italic leading-6 text-zinc-600">
                  {example.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {task.constraints.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
            Ограничения
          </h3>
          <ul className="list-none space-y-1.5">
            {task.constraints.map((item) => (
              <li
                key={item}
                className="relative pl-4 text-[0.925rem] leading-7 text-zinc-700 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
          На что смотреть
        </h3>
        <ul className="list-none space-y-1.5">
          {task.teacherFocus.map((item) => (
            <li
              key={item}
              className="relative pl-4 text-[0.925rem] leading-7 text-zinc-700 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-zinc-400"
            >
              <strong className="font-semibold text-zinc-900">{item}</strong>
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
    return <p className="text-muted-foreground">{empty}</p>
  }
  return <MarkdownContent content={text} tone="light" />
}

function InlineView({ comments }: { comments: InlineComment[] | null }) {
  if (!comments) {
    return (
      <p className="text-muted-foreground">
        Нажми «Inline», чтобы получить построчные комментарии.
      </p>
    )
  }

  if (comments.length === 0) {
    return <p className="text-muted-foreground">LLM не нашёл значимых строк.</p>
  }

  return (
    <div className="space-y-2">
      {comments.map((item, index) => (
        <div
          key={`${item.line}-${index}`}
          className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
        >
          <div className="mb-1 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">строка {item.line}</span>
            <VerdictBadge verdict={item.verdict} />
          </div>
          <MarkdownContent content={item.comment} tone="light" />
        </div>
      ))}
    </div>
  )
}

function EvaluateView({ result }: { result: EvaluateResult | null }) {
  if (!result) {
    return (
      <p className="text-muted-foreground">
        Нажми «Оценить быстро» или «Оценить подробно».
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border p-3 ${
          result.pass
            ? 'border-emerald-200 bg-emerald-50'
            : 'border-rose-200 bg-rose-50'
        }`}
      >
        <p className="text-lg font-semibold text-zinc-900">
          {result.pass ? 'PASS' : 'FAIL'} · {result.score}/100
        </p>
        <div className="mt-1">
          <MarkdownContent content={result.summary} tone="light" />
        </div>
      </div>

      {result.issues.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
            Проблемы
          </h3>
          <ul className="list-none space-y-1.5">
            {result.issues.map((issue) => (
              <li
                key={issue}
                className="relative pl-4 text-[0.925rem] leading-7 text-zinc-700 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-rose-400"
              >
                <MarkdownContent content={issue} tone="light" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {result.missedEdgeCases.length > 0 && (
        <section>
          <h3 className="mb-2 text-[0.95rem] font-semibold text-zinc-800">
            Пропущенные edge cases
          </h3>
          <ul className="list-none space-y-1.5">
            {result.missedEdgeCases.map((item) => (
              <li
                key={item}
                className="relative rounded-lg border-l-[3px] border-amber-400 bg-amber-50 py-1.5 pl-3 text-[0.9rem] leading-6 text-zinc-700"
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
  const variant: Record<InlineComment['verdict'], 'secondary' | 'outline' | 'destructive' | 'default'> = {
    OK: 'secondary',
    'Лучше иначе': 'outline',
    Бесполезно: 'outline',
    Ошибка: 'destructive',
  }
  return (
    <Badge variant={variant[verdict]} className="font-normal">
      {verdict}
    </Badge>
  )
}
