import { useCallback, useState } from 'react'
import { chatCompletion, extractJson } from '../llm/client'
import {
  buildEvaluateMessages,
  buildHintMessages,
  buildInlineMessages,
  buildTeacherMessages,
} from '../llm/prompts'
import {
  getCachedResponse,
  makeCacheKey,
  setCachedResponse,
} from '../lib/sessionStore'
import type {
  EvaluateMode,
  EvaluateResult,
  HintLevel,
  InlineComment,
  Task,
} from '../types/task'

type ActionState = {
  loading: boolean
  error: string | null
}

const idle: ActionState = { loading: false, error: null }

async function withCache(
  taskId: string,
  code: string,
  action: string,
  fetcher: () => Promise<string>,
): Promise<{ text: string; fromCache: boolean }> {
  const key = await makeCacheKey(taskId, code, action)
  const cached = getCachedResponse(key)
  if (cached != null) {
    return { text: cached, fromCache: true }
  }
  const text = await fetcher()
  setCachedResponse(key, text)
  return { text, fromCache: false }
}

export function useLlmActions(task: Task, code: string) {
  const [state, setState] = useState<ActionState>(idle)
  const [inlineComments, setInlineComments] = useState<InlineComment[] | null>(
    null,
  )
  const [teacherText, setTeacherText] = useState<string | null>(null)
  const [hintText, setHintText] = useState<string | null>(null)
  const [evaluateResult, setEvaluateResult] = useState<EvaluateResult | null>(
    null,
  )
  const [rawPanel, setRawPanel] = useState<string | null>(null)
  const [fromCache, setFromCache] = useState(false)

  const run = useCallback(
    async (label: string, action: () => Promise<void>) => {
      setState({ loading: true, error: null })
      setFromCache(false)
      try {
        await action()
        setState({ loading: false, error: null })
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        setState({ loading: false, error: `${label}: ${message}` })
      }
    },
    [],
  )

  const runInline = useCallback(() => {
    return run('Inline', async () => {
      const { text, fromCache: cached } = await withCache(
        task.id,
        code,
        'inline',
        () =>
          chatCompletion(buildInlineMessages(task, code), {
            temperature: 0.3,
            maxTokens: 1400,
          }),
      )
      setFromCache(cached)
      const parsed = extractJson<InlineComment[]>(text)
      setInlineComments(parsed)
      setRawPanel(null)
    })
  }, [code, run, task])

  const runTeacher = useCallback(() => {
    return run('Учитель', async () => {
      const { text, fromCache: cached } = await withCache(
        task.id,
        '', // teacher не зависит от кода
        'teacher',
        () =>
          chatCompletion(buildTeacherMessages(task), {
            temperature: 0.5,
            maxTokens: 1400,
          }),
      )
      setFromCache(cached)
      setTeacherText(text)
      setRawPanel(text)
    })
  }, [run, task])

  const runHint = useCallback(
    (level: HintLevel) => {
      return run('Подсказки', async () => {
        const { text, fromCache: cached } = await withCache(
          task.id,
          '',
          `hint:${level}`,
          () =>
            chatCompletion(buildHintMessages(task, level), {
              temperature: level === 'light' ? 0.55 : 0.45,
              maxTokens:
                level === 'strong' ? 1200 : level === 'medium' ? 700 : 350,
            }),
        )
        setFromCache(cached)
        setHintText(text)
        setRawPanel(text)
      })
    },
    [run, task],
  )

  const runEvaluate = useCallback(
    (mode: EvaluateMode) => {
      return run('Оценить', async () => {
        const { text, fromCache: cached } = await withCache(
          task.id,
          code,
          `evaluate:${mode}`,
          () =>
            chatCompletion(buildEvaluateMessages(task, code, mode), {
              temperature: 0,
              maxTokens: mode === 'quick' ? 400 : 900,
            }),
        )
        setFromCache(cached)
        const parsed = extractJson<EvaluateResult>(text)
        setEvaluateResult(parsed)
        setRawPanel(null)
      })
    },
    [code, run, task],
  )

  return {
    state,
    fromCache,
    inlineComments,
    teacherText,
    hintText,
    evaluateResult,
    rawPanel,
    runInline,
    runTeacher,
    runHint,
    runEvaluate,
  }
}
