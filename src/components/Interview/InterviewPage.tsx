import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpenIcon, LayersIcon, SearchIcon, ShuffleIcon } from 'lucide-react'
import { InterviewBrowse } from '@/components/Interview/InterviewBrowse'
import { InterviewFlashcards } from '@/components/Interview/InterviewFlashcards'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { interviewMatchesQuery, interviewQuestions } from '@/data/interview'
import { loadInterviewProgress, saveInterviewProgress, statusOf } from '@/lib/interviewStorage'
import type { InterviewLevel, InterviewProgressMap, InterviewStatus } from '@/types/interview'

type StatusFilter = 'all' | 'open' | InterviewStatus
type TabValue = 'cards' | 'browse'

function shuffleIds(ids: string[]): string[] {
  const next = [...ids]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

const statusFilterItems: Record<StatusFilter, string> = {
  all: 'Все статусы',
  open: 'Невыученные',
  new: 'Новые',
  again: 'Повторить',
  learning: 'Учу',
  known: 'Знаю',
}

const levelItems: Record<'all' | InterviewLevel, string> = {
  all: 'Любой уровень',
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior',
}

export function InterviewPage() {
  const [tab, setTab] = useState<TabValue>('cards')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState<'all' | InterviewLevel>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('open')
  const [shuffleNonce, setShuffleNonce] = useState(0)
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null)
  const [progress, setProgress] = useState<InterviewProgressMap>(() =>
    typeof localStorage === 'undefined' ? {} : loadInterviewProgress(),
  )

  const categories = useMemo(() => {
    return [...new Set(interviewQuestions.map((question) => question.category))]
  }, [])

  const categoryItems = useMemo(
    () => ({
      all: 'Все темы',
      ...Object.fromEntries(categories.map((item) => [item, item])),
    }),
    [categories],
  )

  const knownCount = useMemo(
    () =>
      interviewQuestions.filter(
        (question) => statusOf(progress, question.id) === 'known',
      ).length,
    [progress],
  )
  const percent =
    interviewQuestions.length === 0
      ? 0
      : Math.round((knownCount / interviewQuestions.length) * 100)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return interviewQuestions.filter((question) => {
      if (category !== 'all' && question.category !== category) return false
      if (level !== 'all' && question.level !== level) return false
      const status = statusOf(progress, question.id)
      if (statusFilter === 'open' && status === 'known') return false
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'open' &&
        status !== statusFilter
      ) {
        return false
      }
      return interviewMatchesQuery(question.id, needle)
    })
  }, [query, category, level, statusFilter, progress])

  const cardQuestions = useMemo(() => {
    if (!shuffledIds) return filtered
    const map = new Map(filtered.map((question) => [question.id, question]))
    const ordered = shuffledIds
      .map((id) => map.get(id))
      .filter((question): question is NonNullable<typeof question> => Boolean(question))
    const extra = filtered.filter((question) => !shuffledIds.includes(question.id))
    return [...ordered, ...extra]
  }, [filtered, shuffledIds])

  const sessionKey = [
    category,
    level,
    statusFilter,
    query.trim().toLowerCase(),
    String(shuffleNonce),
  ].join('|')

  function handleShuffle() {
    setShuffledIds(shuffleIds(filtered.map((question) => question.id)))
    setShuffleNonce((value) => value + 1)
  }

  const handleRate = useCallback((id: string, status: Exclude<InterviewStatus, 'new'>) => {
    setProgress((current) => {
      const next = { ...current, [id]: status }
      saveInterviewProgress(next)
      return next
    })
  }, [])

  function handleReset() {
    if (!window.confirm('Сбросить отметки «знаю / учу / повторить»?')) return
    saveInterviewProgress({})
    setProgress({})
  }

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-6">
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/" />}>
          ← К задачам
        </Button>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Собеседование
        </p>
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/quiz" />}>
          JS Quiz
        </Button>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
        <header className="flex flex-col gap-3">
          <div>
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
              Вопросы к собесу
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Карточки для активного вспоминания и справочник по темам. Список
              берётся из `interview.md`.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                Выучено {knownCount} из {interviewQuestions.length}
              </span>
              <button
                type="button"
                className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                onClick={handleReset}
              >
                Сбросить прогресс
              </button>
            </div>
            <Progress value={percent} />
          </div>
        </header>

        <Card className="bg-white shadow-sm">
          <CardContent className="flex flex-col gap-4">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск по вопросам и ответам"
                className="pl-8"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="interview-category">Тема</Label>
                <Select
                  value={category}
                  onValueChange={(value) => {
                    if (value) setCategory(value)
                  }}
                  items={categoryItems}
                >
                  <SelectTrigger id="interview-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryItems).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="interview-level">Уровень</Label>
                <Select
                  value={level}
                  onValueChange={(value) => {
                    if (value) setLevel(value as 'all' | InterviewLevel)
                  }}
                  items={levelItems}
                >
                  <SelectTrigger id="interview-level" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(levelItems).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="interview-status">Прогресс</Label>
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    if (value) setStatusFilter(value as StatusFilter)
                  }}
                  items={statusFilterItems}
                >
                  <SelectTrigger id="interview-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusFilterItems).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Показано {filtered.length} из {interviewQuestions.length}
              </p>
              {tab === 'cards' ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShuffle}
                >
                  <ShuffleIcon />
                  Перемешать
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <Tabs value={tab} onValueChange={(value) => {
          if (value === 'cards' || value === 'browse') setTab(value)
        }}>
          <TabsList className="w-full sm:w-fit">
            <TabsTrigger value="cards">
              <LayersIcon />
              Карточки
            </TabsTrigger>
            <TabsTrigger value="browse">
              <BookOpenIcon />
              Справочник
            </TabsTrigger>
          </TabsList>
          <TabsContent value="cards" keepMounted className="pt-4">
            <InterviewFlashcards
              questions={cardQuestions}
              progress={progress}
              sessionKey={sessionKey}
              dropKnown={statusFilter === 'open'}
              onRate={handleRate}
            />
          </TabsContent>
          <TabsContent value="browse" className="pt-4">
            <InterviewBrowse
              questions={filtered}
              progress={progress}
              onRate={handleRate}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
