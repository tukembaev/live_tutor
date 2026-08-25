export type ChatMessage = {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export type ChatOptions = {
  temperature?: number
  maxTokens?: number
}

function getConfig() {
  const apiKey = import.meta.env.VITE_LLM_API_KEY as string | undefined
  const baseUrl = (import.meta.env.VITE_LLM_BASE_URL as string | undefined)?.replace(
    /\/$/,
    '',
  )
  const model = import.meta.env.VITE_LLM_MODEL as string | undefined
  const provider = (import.meta.env.VITE_LLM_PROVIDER as string | undefined) ?? 'groq'

  if (!apiKey) {
    throw new Error(
      'Не задан VITE_LLM_API_KEY. Создай .env.local (см. .env.example).',
    )
  }
  if (!baseUrl) {
    throw new Error('Не задан VITE_LLM_BASE_URL.')
  }
  if (!model) {
    throw new Error('Не задан VITE_LLM_MODEL.')
  }

  return { apiKey, baseUrl, model, provider }
}

export async function chatCompletion(
  messages: ChatMessage[],
  options: ChatOptions = {},
): Promise<string> {
  const { apiKey, baseUrl, model } = getConfig()
  const temperature = options.temperature ?? 0.1
  const maxTokens = options.maxTokens ?? 900

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`LLM ошибка ${response.status}: ${text.slice(0, 400)}`)
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }

  const content = data.choices?.[0]?.message?.content
  if (!content) {
    throw new Error('LLM вернул пустой ответ')
  }

  return content.trim()
}

/** LLM часто ставит trailing commas — JSON.parse их не принимает. */
function sanitizeLlmJson(text: string): string {
  return text.replace(/,\s*([\]}])/g, '$1')
}

function parseJsonCandidate<T>(text: string): T {
  return JSON.parse(sanitizeLlmJson(text)) as T
}

export function extractJson<T>(raw: string): T {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const candidate = (fenced?.[1] ?? raw).trim()

  try {
    return parseJsonCandidate<T>(candidate)
  } catch {
    const startObj = candidate.indexOf('{')
    const startArr = candidate.indexOf('[')
    const start =
      startObj === -1
        ? startArr
        : startArr === -1
          ? startObj
          : Math.min(startObj, startArr)
    const endObj = candidate.lastIndexOf('}')
    const endArr = candidate.lastIndexOf(']')
    const end = Math.max(endObj, endArr)

    if (start >= 0 && end > start) {
      try {
        return parseJsonCandidate<T>(candidate.slice(start, end + 1))
      } catch {
        // fall through
      }
    }
    throw new Error('Не удалось распарсить JSON из ответа LLM')
  }
}
