import { Link } from 'react-router-dom'
import { useMemo, useState, type ReactNode } from 'react'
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

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      if (category !== 'all' && task.category !== category) return false
      if (language !== 'all' && task.language !== language) return false
      if (pattern !== 'all' && task.pattern !== pattern) return false
      return true
    })
  }, [category, language, pattern])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <div className="mb-2 flex items-center justify-between gap-4">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">
            Live Coding Trainer
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/interview"
              className="text-sm text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:decoration-cyan-300"
            >
              Собеседование
            </Link>
            <Link
              to="/quiz"
              className="text-sm text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:decoration-cyan-300"
            >
              JS Quiz
            </Link>
          </div>
        </div>
        <h1 className="text-3xl font-semibold text-white">Каталог задач</h1>
        <p className="mt-2 max-w-2xl text-slate-300">
          Тренируй паттерны, JS/TS и React для собесов. Подсказки и оценка — по
          кнопкам через LLM. Без скрытых тестов.
        </p>
      </header>

      <div className="mb-6 grid gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 md:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm text-slate-300">
          Категория
          <select
            className="rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-white"
            value={category}
            onChange={(e) => setCategory(e.target.value as TaskCategory | 'all')}
          >
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-slate-300">
          Язык
          <select
            className="rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-white"
            value={language}
            onChange={(e) => setLanguage(e.target.value as TaskLanguage | 'all')}
          >
            {Object.entries(languageLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-slate-300">
          Паттерн
          <select
            className="rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-white"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
          >
            <option value="all">Все паттерны</option>
            {patterns.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-4 text-sm text-slate-400">
        Найдено: {filtered.length} из {tasks.length}
      </p>

      <div className="grid gap-3">
        {filtered.map((task) => (
          <Link
            key={task.id}
            to={`/task/${task.id}`}
            className="group rounded-2xl border border-slate-700/80 bg-slate-900/50 p-4 transition hover:border-cyan-500/60 hover:bg-slate-900"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-medium text-white group-hover:text-cyan-200">
                {task.title}
              </h2>
              <Badge>{categoryLabels[task.category]}</Badge>
              <Badge>{languageLabels[task.language]}</Badge>
              <Badge>{task.pattern}</Badge>
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-slate-400">
              {task.statement}
            </p>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-600 p-8 text-center text-slate-400">
            Нет задач по выбранным фильтрам. Добавь файлы в `src/tasks/…`.
          </div>
        )}
      </div>
    </div>
  )
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-slate-600 bg-slate-950 px-2 py-0.5 text-xs text-slate-300">
      {children}
    </span>
  )
}
