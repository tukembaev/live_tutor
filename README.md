# Live Coding Тренажёр

Локальный тренажёр для подготовки к live coding / LeetCode easy–medium.

- Каталог задач из JSON-файлов
- Monaco-редактор
- Кнопки: **Inline**, **Учитель**, **Подсказки** (3 уровня), **Оценить** (быстро/подробно)
- **Консоль** только для JS-задач (Web Worker)
- Судья и наставник — LLM (без скрытых тестов)
- Ответы и UI на русском
- Прогресс только в `sessionStorage` (в пределах вкладки)

## Стек

React + Vite + TypeScript + Tailwind + Monaco + Zod + Groq/OpenAI-compatible API

## Быстрый старт

```bash
npm install
cp .env.example .env.local
# вставь ключ в VITE_LLM_API_KEY
npm run dev
```

Открой http://localhost:5173

## LLM: Groq (по умолчанию) → OpenAI

`.env.local`:

```env
VITE_LLM_PROVIDER=groq
VITE_LLM_API_KEY=gsk_...
VITE_LLM_MODEL=openai/gpt-oss-120b
VITE_LLM_BASE_URL=https://api.groq.com/openai/v1
```

Переключение на OpenAI (pay-as-you-go) — только env, код не меняется:

```env
VITE_LLM_PROVIDER=openai
VITE_LLM_API_KEY=sk-...
VITE_LLM_MODEL=gpt-4o-mini
VITE_LLM_BASE_URL=https://api.openai.com/v1
```

## Добавление задач

См. контракт: [`src/tasks/README.md`](src/tasks/README.md)

Пример запроса Cursor-агенту:

> Добавь в `easy/js` ещё 2 задачи на sliding-window

Структура:

```text
src/tasks/{fundamentals|easy|medium|hard}/{js|ts|react}/<slug>.json
```

## Кнопки

| Кнопка | Что делает |
|---|---|
| Inline | Построчные комментарии по твоему коду |
| Учитель | Паттерн и use-case без разбора твоего решения |
| Подсказки | Лёгкая / средняя / сильная |
| Оценить | Pass/fail по rubric (быстро или подробно) |
| Консоль | Запуск JS в песочнице (disabled для ts/react) |

Повторный запрос с тем же кодом берётся из кэша сессии (стабильный вердикт + экономия токенов).
