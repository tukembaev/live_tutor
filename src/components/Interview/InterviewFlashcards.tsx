import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, EyeIcon } from 'lucide-react'
import { MarkdownContent } from '@/components/Markdown/MarkdownContent'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { LevelBadge, RateButtons, StatusBadge } from '@/components/Interview/interviewMeta'
import { statusOf } from '@/lib/interviewStorage'
import type { InterviewProgressMap, InterviewQuestion, InterviewStatus } from '@/types/interview'

type Props = {
  questions: InterviewQuestion[]
  progress: InterviewProgressMap
  sessionKey: string
  dropKnown: boolean
  onRate: (id: string, status: Exclude<InterviewStatus, 'new'>) => void
}

export function InterviewFlashcards({
  questions,
  progress,
  sessionKey,
  dropKnown,
  onRate,
}: Props) {
  const [order, setOrder] = useState<string[]>(() => questions.map((item) => item.id))
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const byId = useMemo(
    () => new Map(questions.map((question) => [question.id, question])),
    [questions],
  )

  const questionsRef = useRef(questions)
  questionsRef.current = questions

  useEffect(() => {
    setOrder(questionsRef.current.map((item) => item.id))
    setIndex(0)
    setRevealed(false)
  }, [sessionKey])

  const deck = order
    .map((id) => byId.get(id))
    .filter((question): question is InterviewQuestion => Boolean(question))
  const total = deck.length
  const current = deck[Math.min(index, Math.max(0, total - 1))]
  const position = current ? deck.findIndex((question) => question.id === current.id) : 0

  function goNext() {
    if (total === 0) return
    setRevealed(false)
    setIndex((value) => (value + 1) % total)
  }

  function goPrev() {
    if (total === 0) return
    setRevealed(false)
    setIndex((value) => (value - 1 + total) % total)
  }

  function onRateAndAdvance(status: Exclude<InterviewStatus, 'new'>) {
    if (!current) return
    const id = current.id
    onRate(id, status)
    setRevealed(false)

    if (status === 'again') {
      setOrder((ids) => {
        const visible = ids.filter((item) => byId.has(item))
        const rest = visible.filter((item) => item !== id)
        return [...rest, id]
      })
      setIndex((value) => (total <= 1 ? 0 : Math.min(value, total - 2)))
      return
    }

    if (status === 'known' && dropKnown) {
      setOrder((ids) => ids.filter((item) => item !== id))
      setIndex((value) => {
        const nextTotal = total - 1
        if (nextTotal <= 0) return 0
        return Math.min(value, nextTotal - 1)
      })
      return
    }

    goNext()
  }

  const keysRef = useRef({
    current,
    revealed,
    goNext,
    goPrev,
    onRateAndAdvance,
  })
  keysRef.current = { current, revealed, goNext, goPrev, onRateAndAdvance }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      const api = keysRef.current
      if (!api.current) return

      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        if (!api.revealed) setRevealed(true)
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        api.goNext()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        api.goPrev()
        return
      }
      if (!api.revealed) return
      if (event.key === '1') api.onRateAndAdvance('again')
      if (event.key === '2') api.onRateAndAdvance('learning')
      if (event.key === '3') api.onRateAndAdvance('known')
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!current) {
    return (
      <Card className="bg-white shadow-sm">
        <CardContent className="py-16 text-center text-muted-foreground">
          По текущим фильтрам вопросов нет — или все уже отмечены как «Знаю».
          Сними фильтр, чтобы повторить выученное.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="bg-white shadow-sm">
        <CardHeader className="gap-3 border-b">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{current.category}</Badge>
            <LevelBadge level={current.level} />
            {current.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-normal">
                {tag}
              </Badge>
            ))}
            <StatusBadge status={statusOf(progress, current.id)} />
            <span className="ml-auto text-xs tabular-nums text-muted-foreground">
              {position + 1} / {total}
            </span>
          </div>
          <h2 className="font-heading text-2xl leading-snug font-semibold tracking-tight">
            {current.title}
          </h2>
        </CardHeader>
        <CardContent className="min-h-48 py-6">
          {revealed ? (
            current.answer ? (
              <div className="animate-in fade-in duration-200">
                <MarkdownContent content={current.answer} tone="light" />
              </div>
            ) : (
              <p className="text-muted-foreground">Ответа в файле пока нет.</p>
            )
          ) : (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <p className="max-w-md text-sm text-muted-foreground">
                Сначала ответь вслух или про себя — потом открой карточку.
              </p>
              <Button size="lg" onClick={() => setRevealed(true)}>
                <EyeIcon />
                Показать ответ
                <kbd className="ml-1 rounded border border-white/20 bg-white/10 px-1.5 font-mono text-[10px]">
                  Space
                </kbd>
              </Button>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3">
          {revealed ? (
            <RateButtons onRate={onRateAndAdvance} />
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Space — ответ · ← → навигация · 1 / 2 / 3 — оценка после открытия
            </p>
          )}
        </CardFooter>
      </Card>

      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={goPrev}>
          <ChevronLeftIcon />
          Назад
        </Button>
        <Button variant="outline" onClick={goNext}>
          Дальше
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  )
}
