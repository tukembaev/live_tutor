import { memo, useCallback, useMemo, useState } from 'react'
import { MarkdownContent } from '@/components/Markdown/MarkdownContent'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  LevelBadge,
  RateButtons,
  StatusBadge,
} from '@/components/Interview/interviewMeta'
import { statusOf } from '@/lib/interviewStorage'
import type { InterviewProgressMap, InterviewQuestion, InterviewStatus } from '@/types/interview'

type Props = {
  questions: InterviewQuestion[]
  progress: InterviewProgressMap
  onRate: (id: string, status: Exclude<InterviewStatus, 'new'>) => void
}

type RowProps = {
  question: InterviewQuestion
  isOpen: boolean
  status: InterviewStatus
  onRate: (id: string, status: Exclude<InterviewStatus, 'new'>) => void
}

const BrowseQuestionRow = memo(function BrowseQuestionRow({
  question,
  isOpen,
  status,
  onRate,
}: RowProps) {
  const handleRate = useCallback(
    (next: Exclude<InterviewStatus, 'new'>) => {
      onRate(question.id, next)
    },
    [onRate, question.id],
  )

  return (
    <AccordionItem value={question.id}>
      <AccordionTrigger className="items-center hover:no-underline">
        <span className="flex min-w-0 flex-1 flex-col gap-1 pr-3 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-left font-medium text-zinc-900">{question.title}</span>
          <span className="flex flex-wrap items-center gap-1.5">
            <LevelBadge level={question.level} />
            <StatusBadge status={status} />
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent>
        {isOpen ? (
          <>
            {question.answer ? (
              <MarkdownContent content={question.answer} tone="light" />
            ) : (
              <p className="text-muted-foreground">Ответа в файле пока нет.</p>
            )}
            <div className="mt-4 max-w-md">
              <RateButtons size="sm" onRate={handleRate} />
            </div>
          </>
        ) : null}
      </AccordionContent>
    </AccordionItem>
  )
})

export function InterviewBrowse({ questions, progress, onRate }: Props) {
  const [open, setOpen] = useState<string[]>([])
  const openSet = useMemo(() => new Set(open), [open])

  const groups = useMemo(() => {
    const map = new Map<string, InterviewQuestion[]>()
    for (const question of questions) {
      const list = map.get(question.category) ?? []
      list.push(question)
      map.set(question.category, list)
    }
    return [...map.entries()]
  }, [questions])

  if (questions.length === 0) {
    return (
      <Card className="bg-white shadow-sm">
        <CardContent className="py-16 text-center text-muted-foreground">
          Ничего не найдено. Попробуй другой поиск или категорию.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {groups.map(([category, items]) => (
        <section key={category} className="flex flex-col gap-2">
          <div className="flex items-center gap-2 px-1">
            <h2 className="text-sm font-medium text-zinc-800">{category}</h2>
            <Badge variant="secondary" className="font-normal">
              {items.length}
            </Badge>
          </div>
          <Card className="bg-white py-0 shadow-sm">
            <CardContent className="px-0">
              <Accordion
                multiple
                keepMounted={false}
                value={open}
                onValueChange={setOpen}
                className="px-4"
              >
                {items.map((question) => (
                  <BrowseQuestionRow
                    key={question.id}
                    question={question}
                    isOpen={openSet.has(question.id)}
                    status={statusOf(progress, question.id)}
                    onRate={onRate}
                  />
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </section>
      ))}
    </div>
  )
}
