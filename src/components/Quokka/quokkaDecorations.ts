import type * as Monaco from 'monaco-editor'
import type { QuokkaResult } from '../../lib/quokka/types'

let stylesInjected = false
function ensureStyles() {
  if (stylesInjected) return
  stylesInjected = true
  const style = document.createElement('style')
  style.id = 'quokka-monaco-styles'
  style.textContent = `
    .quokka-inline {
      color: #94a3b8 !important;
      font-style: italic;
      margin-left: 1.25rem;
      opacity: 0.85;
      pointer-events: none;
    }
    .quokka-inline-error {
      color: #fb7185 !important;
      font-style: italic;
      margin-left: 1.25rem;
      opacity: 0.95;
    }
    .quokka-cover-ok {
      background: #22c55e;
      width: 8px !important;
      height: 8px !important;
      margin-left: 4px;
      margin-top: 6px;
      border-radius: 2px;
    }
    .quokka-cover-skip {
      background: #64748b;
      width: 8px !important;
      height: 8px !important;
      margin-left: 4px;
      margin-top: 6px;
      border-radius: 2px;
    }
    .quokka-cover-err {
      background: #ef4444;
      width: 8px !important;
      height: 8px !important;
      margin-left: 4px;
      margin-top: 6px;
      border-radius: 2px;
    }
  `
  document.head.appendChild(style)
}

function truncate(text: string, max = 72): string {
  if (text.length <= max) return text
  return `${text.slice(0, max - 1)}…`
}

export function applyQuokkaDecorations(
  editor: Monaco.editor.IStandaloneCodeEditor,
  monaco: typeof Monaco,
  result: QuokkaResult | null,
): Monaco.editor.IEditorDecorationsCollection {
  ensureStyles()

  const decorations: Monaco.editor.IModelDeltaDecoration[] = []

  if (result) {
    for (const line of result.lines) {
      const range = new monaco.Range(line.line, 1, line.line, 1)

      const glyphClass =
        line.coverage === 'executed'
          ? 'quokka-cover-ok'
          : line.coverage === 'error'
            ? 'quokka-cover-err'
            : 'quokka-cover-skip'

      decorations.push({
        range,
        options: {
          isWholeLine: false,
          glyphMarginClassName: glyphClass,
          glyphMarginHoverMessage: {
            value:
              line.coverage === 'executed'
                ? 'Выполнено'
                : line.coverage === 'error'
                  ? `Ошибка: ${line.error ?? result.error?.message ?? ''}`
                  : 'Не исполнялось',
          },
        },
      })

      const inlineText = line.error
        ? `⚠ ${truncate(line.error)}`
        : line.preview
          ? truncate(line.preview)
          : line.logs?.length
            ? truncate(line.logs.join(' '))
            : null

      if (inlineText) {
        decorations.push({
          range: new monaco.Range(line.line, 1, line.line, Number.MAX_SAFE_INTEGER),
          options: {
            after: {
              content: `  ${inlineText}`,
              inlineClassName:
                line.coverage === 'error' || line.error
                  ? 'quokka-inline-error'
                  : 'quokka-inline',
            },
          },
        })
      }
    }

    if (result.error?.line && !result.lines.some((l) => l.line === result.error?.line && l.error)) {
      const line = result.error.line
      decorations.push({
        range: new monaco.Range(line, 1, line, 1),
        options: {
          glyphMarginClassName: 'quokka-cover-err',
          after: {
            content: `  ⚠ ${truncate(result.error.message)}`,
            inlineClassName: 'quokka-inline-error',
          },
        },
      })
    }
  }

  // Prefer createDecorationsCollection when available
  const anyEditor = editor as Monaco.editor.IStandaloneCodeEditor & {
    createDecorationsCollection?: (
      decorations: Monaco.editor.IModelDeltaDecoration[],
    ) => Monaco.editor.IEditorDecorationsCollection
  }

  if (typeof anyEditor.createDecorationsCollection === 'function') {
    return anyEditor.createDecorationsCollection(decorations)
  }

  // Fallback for older monaco
  let decorationIds = editor.deltaDecorations([], decorations)
  return {
    clear: () => {
      decorationIds = editor.deltaDecorations(decorationIds, [])
    },
    set: (next: Monaco.editor.IModelDeltaDecoration[]) => {
      decorationIds = editor.deltaDecorations(decorationIds, next)
    },
  } as Monaco.editor.IEditorDecorationsCollection
}

export function registerQuokkaHover(
  monaco: typeof Monaco,
  getResult: () => QuokkaResult | null,
): Monaco.IDisposable {
  return monaco.languages.registerHoverProvider(['javascript', 'typescript'], {
    provideHover(model, position) {
      const result = getResult()
      if (!result) return null

      const word = model.getWordAtPosition(position)
      if (!word) return null

      const variable = result.variables.find((v) => v.name === word.word)
      const lineInfo = result.lines.find((l) => l.line === position.lineNumber)

      if (!variable && !lineInfo?.value && !lineInfo?.preview) return null

      const title = variable
        ? `**${variable.name}**`
        : `**строка ${position.lineNumber}**`
      const preview = variable?.preview ?? lineInfo?.preview ?? ''
      const full = variable?.value ?? lineInfo?.value
      const json =
        full !== undefined
          ? '```json\n' +
            JSON.stringify(full, null, 2).slice(0, 4000) +
            '\n```'
          : ''

      return {
        range: new monaco.Range(
          position.lineNumber,
          word.startColumn,
          position.lineNumber,
          word.endColumn,
        ),
        contents: [
          { value: title },
          { value: `\`${preview}\`` },
          ...(json ? [{ value: json }] : []),
        ],
      }
    },
  })
}
