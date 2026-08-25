import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QuizPlay } from '@/components/Quiz/QuizPlay'
import { QuizResult } from '@/components/Quiz/QuizResult'
import { QuizSetup } from '@/components/Quiz/QuizSetup'
import { Button } from '@/components/ui/button'
import { quizQuestions } from '@/data/quizzer'
import { answersFromForm, assembleQuiz, sameAnswers } from '@/lib/assembleQuiz'
import { saveQuizSession } from '@/lib/quizStorage'
import type { QuizQuestion, QuizSessionMetrics, QuizSettings } from '@/types/quiz'

type Step = 'setup' | 'play' | 'result'

function scoreQuiz(questions: QuizQuestion[], form: HTMLFormElement) {
  let correct = 0
  let wrong = 0
  let skipped = 0

  for (const question of questions) {
    const selected = answersFromForm(form, String(question.id), question.multiple)
    if (selected.length === 0) {
      skipped += 1
    } else if (sameAnswers(question.correct, selected)) {
      correct += 1
    } else {
      wrong += 1
    }
  }

  return { correct, wrong, skipped }
}

export function QuizPage() {
  const [step, setStep] = useState<Step>('setup')
  const [settings, setSettings] = useState<QuizSettings | null>(null)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [startedAt, setStartedAt] = useState(0)
  const [session, setSession] = useState<QuizSessionMetrics | null>(null)

  function handleStart(nextSettings: QuizSettings) {
    setSettings(nextSettings)
    setQuestions(
      assembleQuiz(quizQuestions, {
        count: nextSettings.questionCount,
        shuffle: nextSettings.shuffled,
      }),
    )
    setStartedAt(Date.now())
    setSession(null)
    setStep('play')
  }

  function handleFinish(form: HTMLFormElement) {
    if (!settings) return
    const { correct, wrong, skipped } = scoreQuiz(questions, form)
    const total = questions.length
    const metrics: QuizSessionMetrics = {
      id: crypto.randomUUID(),
      startedAt,
      durationMs: Date.now() - startedAt,
      mode: settings.mode,
      questionCount: total,
      shuffled: settings.shuffled,
      reveal: settings.reveal,
      correct,
      wrong,
      skipped,
      percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    }
    saveQuizSession(metrics)
    setSession(metrics)
    setStep('result')
  }

  function handleRetry() {
    setSettings(null)
    setQuestions([])
    setSession(null)
    setStep('setup')
  }

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-6">
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/" />}>
          ← К задачам
        </Button>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          JS Quiz
        </p>
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link to="/interview" />}>
          Собеседование
        </Button>
      </div>
      {step === 'setup' ? <QuizSetup onStart={handleStart} /> : null}
      {step === 'play' && settings ? (
        <QuizPlay
          key={startedAt}
          questions={questions}
          settings={settings}
          onFinish={handleFinish}
        />
      ) : null}
      {step === 'result' && session ? (
        <QuizResult session={session} onRetry={handleRetry} />
      ) : null}
    </div>
  )
}
