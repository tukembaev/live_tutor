import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { quizQuestions } from '@/data/quizzer'
import { loadQuizSessions } from '@/lib/quizStorage'
import type { QuizMode, QuizReveal, QuizSessionMetrics, QuizSettings } from '@/types/quiz'

const COUNT_OPTIONS = [
  { value: '10', label: '10 вопросов' },
  { value: '25', label: '25 вопросов' },
  { value: '50', label: '50 вопросов' },
  { value: 'all', label: `Все (${quizQuestions.length})` },
] as const

type Props = {
  onStart: (settings: QuizSettings) => void
}

function formatSession(session: QuizSessionMetrics): string {
  const date = new Date(session.startedAt).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
  return `${date} · ${session.percent}% · ${session.questionCount} вопр.`
}

export function QuizSetup({ onStart }: Props) {
  const [mode, setMode] = useState<QuizMode>('practice')
  const [countKey, setCountKey] = useState<string>('10')
  const [shuffled, setShuffled] = useState(true)
  const [reveal, setReveal] = useState<QuizReveal>('immediate')
  const [sessions, setSessions] = useState<QuizSessionMetrics[]>([])

  useEffect(() => {
    setSessions(loadQuizSessions())
  }, [])

  function handleModeChange(value: QuizMode) {
    setMode(value)
    setReveal(value === 'practice' ? 'immediate' : 'end')
  }

  function handleStart() {
    const questionCount =
      countKey === 'all' ? quizQuestions.length : Number(countKey)
    onStart({
      mode,
      questionCount,
      shuffled,
      reveal,
    })
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10">
      <Card className="bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Сборка квиза</CardTitle>
          <CardDescription>
            JavaScript-вопросы из quizzer.md. Сейчас в банке {quizQuestions.length}{' '}
            вопросов.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <Label>Режим</Label>
            <RadioGroup
              value={mode}
              onValueChange={(value) => handleModeChange(value as QuizMode)}
              className="gap-3"
            >
              <Label
                htmlFor="mode-practice"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-input p-3"
              >
                <RadioGroupItem id="mode-practice" value="practice" />
                <span className="flex flex-col gap-1">
                  <span>Тренировка</span>
                  <span className="font-normal text-muted-foreground">
                    Можно пропускать. По умолчанию ответ показывается сразу.
                  </span>
                </span>
              </Label>
              <Label
                htmlFor="mode-exam"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-input p-3"
              >
                <RadioGroupItem id="mode-exam" value="exam" />
                <span className="flex flex-col gap-1">
                  <span>Экзамен</span>
                  <span className="font-normal text-muted-foreground">
                    Все вопросы обязательные. По умолчанию ответы в конце.
                  </span>
                </span>
              </Label>
            </RadioGroup>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="quiz-count">Количество вопросов</Label>
            <Select
              value={countKey}
              onValueChange={(value) => {
                if (value) setCountKey(value)
              }}
              items={Object.fromEntries(COUNT_OPTIONS.map((item) => [item.value, item.label]))}
            >
              <SelectTrigger id="quiz-count" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COUNT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <Label htmlFor="quiz-shuffle">Перемешать вопросы</Label>
              <p className="text-sm text-muted-foreground">
                Иначе идут в порядке файла.
              </p>
            </div>
            <Switch
              id="quiz-shuffle"
              checked={shuffled}
              onCheckedChange={setShuffled}
            />
          </div>

          <div className="flex flex-col gap-3">
            <Label>Показывать ответ</Label>
            <RadioGroup
              value={reveal}
              onValueChange={(value) => setReveal(value as QuizReveal)}
              className="gap-3"
            >
              <Label
                htmlFor="reveal-immediate"
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-input p-3"
              >
                <RadioGroupItem id="reveal-immediate" value="immediate" />
                Сразу после вопроса
              </Label>
              <Label
                htmlFor="reveal-end"
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-input p-3"
              >
                <RadioGroupItem id="reveal-end" value="end" />
                Только в конце
              </Label>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg" onClick={handleStart}>
            Начать
          </Button>
        </CardFooter>
      </Card>

      {sessions.length > 0 ? (
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Последние сессии</CardTitle>
            <CardDescription>Только метрики, без разбора ответов.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {sessions.slice(0, 8).map((session, index) => (
              <div key={session.id}>
                {index > 0 ? <Separator className="mb-2" /> : null}
                <p className="text-sm text-muted-foreground">
                  {formatSession(session)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
