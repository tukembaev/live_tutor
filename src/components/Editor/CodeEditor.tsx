import Editor, { type OnMount } from '@monaco-editor/react'
import { useEffect, useRef } from 'react'
import type { TaskLanguage } from '../../types/task'
import type { QuokkaResult } from '../../lib/quokka/types'
import {
  applyQuokkaDecorations,
  registerQuokkaHover,
} from '../Quokka/quokkaDecorations'
import type * as Monaco from 'monaco-editor'

const languageMap: Record<TaskLanguage, string> = {
  js: 'javascript',
  ts: 'typescript',
  react: 'typescript',
}

type Props = {
  language: TaskLanguage
  value: string
  onChange: (value: string) => void
  quokkaResult?: QuokkaResult | null
  quokkaEnabled?: boolean
}

export function CodeEditor({
  language,
  value,
  onChange,
  quokkaResult = null,
  quokkaEnabled = false,
}: Props) {
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null)
  const monacoRef = useRef<typeof Monaco | null>(null)
  const decorationsRef = useRef<Monaco.editor.IEditorDecorationsCollection | null>(
    null,
  )
  const hoverRef = useRef<Monaco.IDisposable | null>(null)
  const resultRef = useRef<QuokkaResult | null>(null)

  resultRef.current = quokkaEnabled ? quokkaResult : null

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor
    monacoRef.current = monaco

    hoverRef.current?.dispose()
    hoverRef.current = registerQuokkaHover(monaco, () => resultRef.current)

    if (quokkaEnabled && quokkaResult) {
      decorationsRef.current?.clear()
      decorationsRef.current = applyQuokkaDecorations(
        editor,
        monaco,
        quokkaResult,
      )
    }
  }

  useEffect(() => {
    const editor = editorRef.current
    const monaco = monacoRef.current
    if (!editor || !monaco) return

    decorationsRef.current?.clear()
    decorationsRef.current = null

    if (!quokkaEnabled) return

    decorationsRef.current = applyQuokkaDecorations(editor, monaco, quokkaResult)
  }, [quokkaResult, quokkaEnabled])

  useEffect(() => {
    return () => {
      decorationsRef.current?.clear()
      hoverRef.current?.dispose()
    }
  }, [])

  return (
    <div className="h-full min-h-[420px] overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <Editor
        height="100%"
        theme="vs"
        language={languageMap[language]}
        value={value}
        onChange={(next) => onChange(next ?? '')}
        onMount={handleMount}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
          padding: { top: 12 },
          glyphMargin: true,
          lineDecorationsWidth: 12,
        }}
      />
    </div>
  )
}
