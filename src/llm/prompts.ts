import type { EvaluateMode, HintLevel, Task } from '../types/task'
import { SYSTEM_PROMPT } from './promptVersion'

function clip(text: string, max = 1200): string {
  if (text.length <= max) return text
  return `${text.slice(0, max)}…`
}

const MARKDOWN_STYLE = `Markdown: ##/### блоки, **ключевое**, *намёк*, \`код\`, > ловушка/акцент, короткие fence строго \`\`\`js (только JavaScript).`
const CODE_LANG_RULE =
  'Любой код/фрагмент/скелет — только JavaScript. Не TypeScript, не Python, не псевдокод вместо JS. Метка fence: ```js'

export function buildInlineMessages(task: Task, code: string) {
  const user = `Задача: ${task.title}
Краткое условие: ${clip(task.statement, 500)}

Код пользователя (нумерация строк с 1):
\`\`\`
${code}
\`\`\`

Верни ТОЛЬКО валидный JSON-массив (без markdown, без trailing commas):
[{"line":1,"verdict":"OK|Лучше иначе|Бесполезно|Ошибка","comment":"..."}]

Как писать comment:
- 1–2 коротких предложения (примерно 8–25 слов). Суть, не вода.
- Что делает строка и почему это хорошо / плохо / рискованно для задачи.
- «Лучше иначе» / «Ошибка» — направление мысли, не готовое решение.
- «OK» — зачем ход полезен (не просто «ок»).

Комментируй только значимые строки (обычно 4–12). Не решай задачу за пользователя.`

  return [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    { role: 'user' as const, content: user },
  ]
}

export function buildTeacherMessages(task: Task) {
  const user = `Паттерн: ${task.pattern}
Фокус: ${task.teacherFocus.join('; ')}
Категория: ${task.category}, язык: ${task.language}
Задача (контекст, НЕ решай её): ${task.title}

Код пользователя НЕ давай и НЕ разбирай — урок про идею и семейство подходов.

Цель: объяснить паттерн **шире текущей задачи** — через разные углы и связанные приёмы.
Пример: если паттерн про бинарный поиск — покажи не только классический binary search, но и поиск границы, «угадай ответ», сужение диапазона, сравнение с линейным поиском и т.п. Коротко, через код.

Структура (Markdown, плотно, ~150–220 слов текста + **3–4 коротких code block на JavaScript**):
## Суть
2–3 предложения: что за идея и зачем (1 жизненный сценарий).

## Как работает
3–5 шагов логики. **Ключевые** слова — жирным.

## Разные углы (обязательно 3–4 мини-примера кода)
Каждый пример — отдельный ### заголовок + \`\`\`js 4–10 строк + 1 строка «зачем это»:
1) ядро паттерна (абстрактно, НЕ решение текущей задачи);
2) родственный приём / вариация;
3) соседняя идея из того же семейства (сравнение, граница, другой критерий, другой контейнер…);
4) опционально: контраст с наивным/другим подходом (2–6 строк).
Примеры должны отличаться друг от друга по сюжету и приёму — не копируй один и тот же алгоритм три раза.

## Ловушка
> одна типичная ошибка и как её заметить.

${CODE_LANG_RULE}
${MARKDOWN_STYLE}
Без воды. Не решай текущую задачу целиком.`

  return [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    { role: 'user' as const, content: user },
  ]
}

const HINT_LIMITS: Record<HintLevel, string> = {
  light: `Уровень: ЛЁГКАЯ (~35–70 слов). Только мягкий толчок к мысли — человек сам должен догадаться.
Можно:
- вопрос к себе, метафора, *курсивный* намёк без имён алгоритмов;
- опционально 1 крошечный JS-фрагмент (2–5 строк, fence \`\`\`js): одна операция/проверка — БЕЗ полного цикла решения и БЕЗ названия подхода.
Нельзя категорически:
- называть подход/структуру прямо («используй hash map / binary search / two pointers»);
- пошаговый план, псевдокод алгоритма, «сначала… потом…»;
- готовые формулы, скелет решения, явная подсказка «смотри на complementary / mid / stack».
Закончи вопросом. Код — только намёк-кусочек на JavaScript, не мини-решение.`,

  medium: `Уровень: СРЕДНЯЯ (~80–130 слов). Уже можно дать направление, но не готовое решение.
Обязательно:
- ## Идея — подход своими словами (можно назвать семейство идей);
- ## Важно — 2–4 опоры / edge cases / почему наивный путь ломается;
- ## Кусочек кода — 1 JS-фрагмент 4–8 строк (\`\`\`js) на *похожей* задаче, с дырами (\`// …\`) — не полное рабочее решение и не код текущей задачи.
Можно лёгкий скелет с пропусками на JavaScript. Нельзя: полный алгоритм текущей задачи.`,

  strong: `Уровень: СИЛЬНАЯ — почти полное решение (~95%), ~5% оставь пользователю.
Обязательно:
- ## Решение — ключевые шаги «почему так»;
- почти полный код текущей задачи на JavaScript (\`\`\`js);
- ## Доделай сам — 1 явная дыра (edge case, off-by-one, return, граница);
- ## Похожий пример — короткий полный JS-кусок (5–8 строк) на родственной идее;
- в конце: сложность + 1 грабля.
Не закрывай дыру за пользователя.`,
}

export function buildHintMessages(task: Task, level: HintLevel) {
  const user = `Задача: ${task.title}
Условие: ${clip(task.statement, 700)}
Must-have: ${task.rubric.mustHave.join('; ')}
Edge cases: ${task.rubric.edgeCases.join('; ')}

${HINT_LIMITS[level]}

${CODE_LANG_RULE}
${MARKDOWN_STYLE}
Стиль: плотный наставник. Не оценивай чужой код — его нет. Только русский.`

  return [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    { role: 'user' as const, content: user },
  ]
}

export function buildEvaluateMessages(
  task: Task,
  code: string,
  mode: EvaluateMode,
) {
  const detail =
    mode === 'quick'
      ? 'Быстрый режим: summary 1–2 предложения, issues максимум 2.'
      : 'Подробный режим: узкие места, пропущенные edge cases, конкретные issues. Summary 2–3 предложения: что ок и что улучшить.'

  const user = `Оцени код по rubric. ${detail}

Задача: ${task.title}
Условие: ${clip(task.statement, 600)}
mustHave: ${JSON.stringify(task.rubric.mustHave)}
failIf: ${JSON.stringify(task.rubric.failIf)}
edgeCases: ${JSON.stringify(task.rubric.edgeCases)}

Код:
\`\`\`
${code}
\`\`\`

Верни ТОЛЬКО JSON:
{"pass":boolean,"score":0-100,"missedEdgeCases":string[],"issues":string[],"summary":string}
pass=true только если mustHave выполнены и нет критичных failIf.
В issues и summary — короткие понятные фразы, без воды.`

  return [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    { role: 'user' as const, content: user },
  ]
}
