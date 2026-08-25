import { useMemo, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2Icon, XCircleIcon } from 'lucide-react'
import { MarkdownContent } from '@/components/Markdown/MarkdownContent'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent } from '@/components/ui/card'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { answersFromForm, sameAnswers } from '@/lib/assembleQuiz'
import type { QuizQuestion, QuizSettings } from '@/types/quiz'

type Props = {
  questions: QuizQuestion[]
  settings: QuizSettings
  onFinish: (form: HTMLFormElement) => void
}

export function QuizPlay({ questions, settings, onFinish }: Props) {
  const formRef = useRef<HTMLFormElement>(null)
  const skipRef = useRef(false)
  const firstName = String(questions[0]?.id ?? 'q')
  const [item, setItem] = useState(firstName)
  const [revealed, setRevealed] = useState(false)

  const items = useMemo(
    () =>
      questions.map((question) => ({
        name: String(question.id),
        required: settings.mode === 'exam',
        choices: question.choices.map((choice) => ({ value: choice.value })),
      })),
    [questions, settings.mode],
  )

  const current = questions.find((question) => String(question.id) === item)
  const currentIndex = questions.findIndex((question) => String(question.id) === item)

  function gradeCurrent(): { ok: boolean; selected: string[] } {
    const form = formRef.current
    if (!form || !current) return { ok: false, selected: [] }
    const selected = answersFromForm(form, String(current.id), current.multiple)
    return { ok: sameAnswers(current.correct, selected), selected }
  }

  function handleItemChange(next: string) {
    const nextIndex = questions.findIndex((question) => String(question.id) === next)
    if (nextIndex < currentIndex) {
      skipRef.current = false
      setRevealed(false)
      setItem(next)
      return
    }

    if (skipRef.current) {
      skipRef.current = false
      setRevealed(false)
      setItem(next)
      return
    }

    if (settings.reveal === 'immediate' && !revealed) {
      setRevealed(true)
      return
    }

    setRevealed(false)
    setItem(next)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (settings.reveal === 'immediate' && !revealed) {
      setRevealed(true)
      return
    }
    onFinish(event.currentTarget)
  }

  const feedback = revealed && current ? gradeCurrent() : null

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <Card className="bg-white shadow-sm">
        <CardContent className="pt-6">
          <Questionnaire
            ref={formRef}
            items={items}
            item={item}
            onItemChange={handleItemChange}
            onSubmit={handleSubmit}
            shortcuts="letters"
            className="gap-5"
          >
            <QuestionnaireProgress
              render={(props, state) => (
                <div {...props}>{`Вопрос ${state.current} из ${state.total}`}</div>
              )}
            />
            {questions.map((question) => (
              <QuestionnaireItem
                key={question.id}
                name={String(question.id)}
                required={settings.mode === 'exam'}
                multiple={question.multiple}
              >
                <QuestionnaireTitle className="sr-only">
                  {question.title}
                </QuestionnaireTitle>
                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,24rem)]">
                  <div className="min-w-0 space-y-3">
                    <p className="font-heading text-lg font-medium leading-snug text-zinc-900">
                      {question.title}
                    </p>
                    <QuestionnaireDescription>
                      {question.multiple
                        ? 'Можно выбрать несколько вариантов.'
                        : 'Выбери один вариант.'}
                    </QuestionnaireDescription>
                    {question.body ? (
                      <MarkdownContent content={question.body} tone="light" />
                    ) : null}
                  </div>
                  <div className="flex min-w-0 flex-col gap-3">
                    <QuestionnaireChoices>
                      {question.choices.map((choice) => (
                        <QuestionnaireChoice
                          key={choice.value}
                          value={choice.value}
                          className="bg-white"
                        >
                          <span className="font-medium">{choice.value}</span>
                          <span>{choice.label}</span>
                        </QuestionnaireChoice>
                      ))}
                    </QuestionnaireChoices>
                    {feedback && String(question.id) === item ? (
                      <Alert variant={feedback.ok ? 'default' : 'destructive'}>
                        {feedback.ok ? (
                          <CheckCircle2Icon />
                        ) : (
                          <XCircleIcon />
                        )}
                        <AlertTitle>
                          {feedback.ok ? 'Верно' : 'Неверно'}
                        </AlertTitle>
                        <AlertDescription>
                          Правильный ответ: {question.correct.join(', ')}
                          {question.explanation ? (
                            <p className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap">
                              {question.explanation}
                            </p>
                          ) : null}
                        </AlertDescription>
                      </Alert>
                    ) : null}
                    <QuestionnaireError />
                  </div>
                </div>
              </QuestionnaireItem>
            ))}
            <QuestionnaireActions>
              <QuestionnairePrevious>Назад</QuestionnairePrevious>
              {settings.mode === 'practice' ? (
                <QuestionnaireSkip
                  onClick={() => {
                    skipRef.current = true
                  }}
                >
                  Пропустить
                </QuestionnaireSkip>
              ) : null}
              <QuestionnaireNext>Далее</QuestionnaireNext>
              <QuestionnaireSubmit>Завершить</QuestionnaireSubmit>
            </QuestionnaireActions>
          </Questionnaire>
        </CardContent>
      </Card>
    </div>
  )
}
