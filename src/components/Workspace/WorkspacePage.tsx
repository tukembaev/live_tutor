import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTaskById } from '../../data/taskLoader'
import { useLlmActions } from '../../hooks/useLlmActions'
import { useQuokka } from '../../hooks/useQuokka'
import { useSessionDraft } from '../../hooks/useSessionDraft'
import { runJsInWorker } from '../../lib/runJs'
import { CodeEditor } from '../Editor/CodeEditor'
import { LeftPanel, type Tab } from '../LeftPanel/LeftPanel'
import { ActionBar } from '../RightPanel/ActionBar'
import type { HintLevel } from '../../types/task'

export function WorkspacePage() {
  const { id = '' } = useParams()
  const task = useMemo(() => getTaskById(id), [id])
  const [activeTab, setActiveTab] = useState<Tab>('statement')
  const [consoleOutput, setConsoleOutput] = useState('')
  const [quokkaActive, setQuokkaActive] = useState(false)

  if (!task) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl text-white">Задача не найдена</h1>
        <Link to="/" className="mt-4 inline-block text-cyan-300 underline">
          Вернуться в каталог
        </Link>
      </div>
    )
  }

  return (
    <WorkspaceInner
      key={task.id}
      task={task}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      consoleOutput={consoleOutput}
      setConsoleOutput={setConsoleOutput}
      quokkaActive={quokkaActive}
      setQuokkaActive={setQuokkaActive}
    />
  )
}

function WorkspaceInner({
  task,
  activeTab,
  setActiveTab,
  consoleOutput,
  setConsoleOutput,
  quokkaActive,
  setQuokkaActive,
}: {
  task: NonNullable<ReturnType<typeof getTaskById>>
  activeTab: Tab
  setActiveTab: (tab: Tab) => void
  consoleOutput: string
  setConsoleOutput: (value: string) => void
  quokkaActive: boolean
  setQuokkaActive: (value: boolean) => void
}) {
  const { code, setCode, resetToStarter } = useSessionDraft(
    task.id,
    task.starterCode,
  )
  const llm = useLlmActions(task, code)
  const languageSupported = task.language === 'js' || task.consoleEnabled
  const quokkaEnabled = quokkaActive || activeTab === 'quokka'

  const quokka = useQuokka({
    code,
    enabled: quokkaEnabled,
    languageSupported,
  })

  const handleHint = (level: HintLevel) => {
    setActiveTab('hints')
    void llm.runHint(level)
  }

  const handleConsole = async () => {
    if (!task.consoleEnabled) return
    setConsoleOutput('Запуск…')
    const result = await runJsInWorker(code)
    const lines = [...result.logs]
    if (result.error) lines.push(`[error] ${result.error}`)
    setConsoleOutput(lines.join('\n') || '(нет вывода)')
  }

  const handleQuokka = () => {
    setQuokkaActive(true)
    setActiveTab('quokka')
    quokka.runNow()
  }

  return (
    <div className="mx-auto flex h-[100dvh] max-w-[1600px] flex-col gap-3 px-3 py-3">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/" className="text-sm text-cyan-300 hover:underline">
            ← Каталог
          </Link>
          <h1 className="text-xl font-semibold text-white">{task.title}</h1>
        </div>
        <div className="text-xs text-slate-400">
          {task.category} · {task.language} · {task.pattern}
        </div>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-2">
        <LeftPanel
          task={task}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab)
            if (tab === 'quokka') setQuokkaActive(true)
          }}
          teacherText={llm.teacherText}
          hintText={llm.hintText}
          evaluateResult={llm.evaluateResult}
          inlineComments={llm.inlineComments}
          rawPanel={llm.rawPanel}
          quokka={{
            result: quokka.result,
            running: quokka.running,
            live: quokka.live,
            onLiveChange: quokka.setLive,
            onRun: quokka.runNow,
            languageSupported,
          }}
        />

        <div className="flex min-h-0 flex-col gap-3">
          <div className="min-h-0 flex-1">
            <CodeEditor
              language={task.language}
              value={code}
              onChange={setCode}
              quokkaEnabled={quokkaEnabled}
              quokkaResult={quokka.result}
            />
          </div>
          <ActionBar
            loading={llm.state.loading}
            consoleEnabled={task.consoleEnabled}
            quokkaEnabled={languageSupported}
            quokkaRunning={quokka.running}
            fromCache={llm.fromCache}
            error={llm.state.error}
            consoleOutput={consoleOutput}
            onInline={() => {
              setActiveTab('inline')
              void llm.runInline()
            }}
            onTeacher={() => {
              setActiveTab('teacher')
              void llm.runTeacher()
            }}
            onHint={handleHint}
            onEvaluateQuick={() => {
              setActiveTab('evaluate')
              void llm.runEvaluate('quick')
            }}
            onEvaluateDetailed={() => {
              setActiveTab('evaluate')
              void llm.runEvaluate('detailed')
            }}
            onConsole={() => {
              void handleConsole()
            }}
            onQuokka={handleQuokka}
            onReset={resetToStarter}
          />
        </div>
      </div>
    </div>
  )
}
