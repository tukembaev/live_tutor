import { taskSchema } from '../schema/taskSchema'
import type { Task } from '../types/task'

const modules = import.meta.glob('../tasks/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, unknown>

function loadTasks(): Task[] {
  const tasks: Task[] = []

  for (const [path, raw] of Object.entries(modules)) {
    const parsed = taskSchema.safeParse(raw)
    if (!parsed.success) {
      console.error(`Невалидная задача: ${path}`, parsed.error.flatten())
      continue
    }
    tasks.push(parsed.data)
  }

  return tasks.sort((a, b) => {
    const categoryOrder = { fundamentals: 0, easy: 1, medium: 2, hard: 3 }
    const languageOrder = { js: 0, ts: 1, react: 2 }
    const byCategory = categoryOrder[a.category] - categoryOrder[b.category]
    if (byCategory !== 0) return byCategory
    const byLanguage = languageOrder[a.language] - languageOrder[b.language]
    if (byLanguage !== 0) return byLanguage
    return a.title.localeCompare(b.title, 'ru')
  })
}

export const tasks: Task[] = loadTasks()

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id)
}

export function getAllPatterns(): string[] {
  return [...new Set(tasks.map((task) => task.pattern))].sort((a, b) =>
    a.localeCompare(b),
  )
}
