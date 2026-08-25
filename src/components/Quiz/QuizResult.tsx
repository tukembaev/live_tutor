import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import type { QuizSessionMetrics } from '@/types/quiz'

type Props = {
  session: QuizSessionMetrics
  onRetry: () => void
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes === 0) return `${seconds} с`
  return `${minutes} мин ${seconds} с`
}

export function QuizResult({ session, onRetry }: Props) {
  const modeLabel = session.mode === 'practice' ? 'Тренировка' : 'Экзамен'
  const revealLabel = session.reveal === 'immediate' ? 'сразу' : 'в конце'

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-10">
      <Card className="bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Результат</CardTitle>
          <CardDescription>
            {modeLabel} · {session.questionCount} вопросов · ответы {revealLabel}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-4xl font-semibold tabular-nums">
            {session.correct}/{session.questionCount}
            <span className="ml-2 text-lg font-medium text-muted-foreground">
              {session.percent}%
            </span>
          </p>
          <Separator />
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Верно</dt>
              <dd className="font-medium">{session.correct}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Неверно</dt>
              <dd className="font-medium">{session.wrong}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Пропущено</dt>
              <dd className="font-medium">{session.skipped}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Время</dt>
              <dd className="font-medium">{formatDuration(session.durationMs)}</dd>
            </div>
          </dl>
        </CardContent>
        <CardFooter className="gap-2">
          <Button className="flex-1" onClick={onRetry}>
            Ещё раз
          </Button>
          <Button variant="outline" className="flex-1" nativeButton={false} render={<Link to="/" />}>
            К задачам
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
