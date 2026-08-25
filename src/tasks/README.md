# Контракт задач для Cursor-агента

Все задачи лежат в:

```text
src/tasks/{fundamentals|easy|medium|hard}/{js|ts|react}/<slug>.json
```

## Правила

1. Один JSON-файл = одна задача.
2. `id` уникален и стабилен (например `easy-js-two-sum`).
3. `language` должен совпадать с папкой.
4. `category` должна совпадать с папкой.
5. `consoleEnabled`:
   - `true` только для `language: "js"`
   - `false` для `ts` и `react`
6. `statement`, `examples`, `rubric`, `teacherFocus` — на русском.
7. `starterCode` — рабочий стартовый шаблон без готового решения.
8. `rubric` обязателен: по нему LLM выносит стабильный pass/fail.

## Шаблон

```json
{
  "id": "easy-js-example",
  "title": "Название",
  "category": "easy",
  "language": "js",
  "pattern": "hash-map",
  "statement": "Условие на русском",
  "examples": [
    {
      "input": "nums = [1,2], target = 3",
      "output": "[0,1]",
      "explanation": "1 + 2 = 3"
    }
  ],
  "constraints": ["1 <= nums.length <= 10^4"],
  "starterCode": "function solve() {\n  // напиши решение\n}\n",
  "rubric": {
    "mustHave": ["корректный результат на примерах"],
    "failIf": ["игнорирует edge cases из rubric"],
    "edgeCases": ["пустой ввод", "дубликаты"]
  },
  "teacherFocus": ["какой паттерн выбрать и почему"],
  "consoleEnabled": true
}
```

## Как просить агента добавить задачи

Примеры запросов:

- «Добавь в `easy/js` ещё 3 задачи на sliding-window»
- «Добавь в `fundamentals/ts` задачу на `Omit`»
- «Добавь в `medium/react` задачу на кастомный хук»

Агент должен создать файл в нужной папке строго по этому шаблону.
