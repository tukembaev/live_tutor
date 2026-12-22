import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getAllPatterns, tasks } from '../../data/taskLoader'
import type { TaskCategory, TaskLanguage } from '../../types/task'

const categoryLabels: Record<TaskCategory | 'all', string> = {
  all: 'Все',
  fundamentals: 'База',
  easy: 'Лёгкие',
  medium: 'Средние',
  hard: 'Сложные',
}

const languageLabels: Record<TaskLanguage | 'all', string> = {
  all: 'Все языки',
  js: 'JS',
  ts: 'TS',
  react: 'React',
}

export function TaskListPage() {
  const [category, setCategory] = useState<TaskCategory | 'all'>('all')
  const [language, setLanguage] = useState<TaskLanguage | 'all'>('all')
  const [pattern, setPattern] = useState<string>('all')
  const patterns = useMemo(() => getAllPatterns(), [])

  const categoryItems = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(categoryLabels).map(([value, label]) => [value, label]),
      ),
    [],
  )

  const languageItems = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(languageLabels).map(([value, label]) => [value, label]),
      ),
    [],
  )

  const patternItems = useMemo(
    () => ({
      all: 'Все паттерны',
      ...Object.fromEntries(patterns.map((item) => [item, item])),
    }),
    [patterns],
  )

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      if (category !== 'all' && task.category !== category) return false
      if (language !== 'all' && task.language !== language) return false
      if (pattern !== 'all' && task.pattern !== pattern) return false
      return true
    })
  }, [category, language, pattern])

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Live Coding Trainer
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link to="/interview" />}
          >
            Собеседование
          </Button>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link to="/quiz" />}
          >
            JS Quiz
          </Button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
        <header>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Каталог задач
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Тренируй паттерны, JS/TS и React для собесов. Подсказки и оценка —
            по кнопкам через LLM. Без скрытых тестов.
          </p>
        </header>

        <Card className="bg-white shadow-sm">
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="task-category">Категория</Label>
                <Select
                  value={category}
                  onValueChange={(value) => {
                    if (value) setCategory(value as TaskCategory | 'all')
                  }}
                  items={categoryItems}
                >
                  <SelectTrigger id="task-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="task-language">Язык</Label>
                <Select
                  value={language}
                  onValueChange={(value) => {
                    if (value) setLanguage(value as TaskLanguage | 'all')
                  }}
                  items={languageItems}
                >
                  <SelectTrigger id="task-language" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(languageLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="task-pattern">Паттерн</Label>
                <Select
                  value={pattern}
                  onValueChange={(value) => {
                    if (value) setPattern(value)
                  }}
                  items={patternItems}
                >
                  <SelectTrigger id="task-pattern" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все паттерны</SelectItem>
                    {patterns.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Найдено {filtered.length} из {tasks.length}
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-3">
          {filtered.map((task) => (
            <Link key={task.id} to={`/task/${task.id}`} className="group block">
              <Card className="bg-white shadow-sm transition hover:border-zinc-300 hover:shadow-md">
                <CardContent className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-medium text-zinc-900 group-hover:text-zinc-700">
                      {task.title}
                    </h2>
                    <Badge variant="secondary" className="font-normal">
                      {categoryLabels[task.category]}
                    </Badge>
                    <Badge variant="secondary" className="font-normal">
                      {languageLabels[task.language]}
                    </Badge>
                    <Badge variant="outline" className="font-normal">
                      {task.pattern}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {task.statement}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}

          {filtered.length === 0 && (
            <Card className="bg-white shadow-sm">
              <CardContent className="py-16 text-center text-muted-foreground">
                Нет задач по выбранным фильтрам. Добавь файлы в `src/tasks/…`.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
