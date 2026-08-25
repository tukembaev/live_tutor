import { memo } from 'react'
import type { Components } from 'react-markdown'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

type Props = {
  content: string
  className?: string
  tone?: 'dark' | 'light'
}

const softBreakCache = new Map<string, string>()

/** Single newlines → markdown hard breaks; leave fenced code untouched. */
function withSoftBreaks(text: string): string {
  const cached = softBreakCache.get(text)
  if (cached !== undefined) return cached
  const parts = text.split(/(```[\s\S]*?```)/g)
  const next = parts
    .map((part, index) => {
      if (index % 2 === 1 || part.startsWith('```')) return part
      return part.replace(/([^\n])\n(?!\n)/g, '$1  \n')
    })
    .join('')
  softBreakCache.set(text, next)
  return next
}

function markdownComponents(tone: 'dark' | 'light'): Components {
  const light = tone === 'light'
  return {
    h1: ({ children }) => (
      <h1
        className={`mb-3 mt-5 text-[1.35rem] font-semibold tracking-tight first:mt-0 ${light ? 'text-zinc-900' : 'text-white'}`}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        className={`mb-2.5 mt-5 border-b pb-1.5 text-[1.05rem] font-semibold tracking-tight first:mt-0 ${light ? 'border-zinc-200 text-zinc-900' : 'border-slate-700/80 text-white'}`}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className={`mb-2 mt-4 text-[0.95rem] font-semibold first:mt-0 ${light ? 'text-zinc-800' : 'text-cyan-100/95'}`}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        className={`mb-1.5 mt-3 text-sm font-semibold first:mt-0 ${light ? 'text-zinc-800' : 'text-slate-100'}`}
      >
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p
        className={`mb-3 text-[0.925rem] leading-7 last:mb-0 ${light ? 'text-zinc-700' : 'text-slate-300'}`}
      >
        {children}
      </p>
    ),
    strong: ({ children }) => (
      <strong className={`font-semibold ${light ? 'text-zinc-900' : 'text-amber-200/95'}`}>
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className={`italic ${light ? 'text-zinc-600' : 'text-cyan-300/90'}`}>{children}</em>
    ),
    ul: ({ children }) => (
      <ul
        className={`mb-3 list-none space-y-1.5 pl-0 last:mb-0 [&>li]:relative [&>li]:pl-4 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.7em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full ${light ? '[&>li]:before:bg-zinc-400' : '[&>li]:before:bg-cyan-400/70'}`}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol
        className={`mb-3 list-decimal space-y-1.5 pl-5 last:mb-0 ${light ? 'marker:text-zinc-400' : 'marker:text-cyan-400/80'}`}
      >
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className={`text-[0.925rem] leading-7 ${light ? 'text-zinc-700' : 'text-slate-300'}`}>
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className={`my-3 rounded-r-lg border-l-[3px] px-3.5 py-2.5 text-[0.9rem] leading-6 [&>p]:mb-0 ${light ? 'border-zinc-300 bg-zinc-100 text-zinc-700' : 'border-amber-400/70 bg-amber-400/5 text-slate-200'}`}
      >
        {children}
      </blockquote>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className={`underline underline-offset-2 ${light ? 'text-blue-700 decoration-blue-300 hover:decoration-blue-700' : 'text-cyan-300 decoration-cyan-500/40 hover:decoration-cyan-300'}`}
        target="_blank"
        rel="noreferrer"
      >
        {children}
      </a>
    ),
    hr: () => (
      <hr className={`my-5 ${light ? 'border-zinc-200' : 'border-slate-700/80'}`} />
    ),
    code: ({ className, children }) => {
      const isBlock = Boolean(className?.includes('language-'))
      if (isBlock) {
        return <code className={className}>{children}</code>
      }
      return (
        <code
          className={`rounded-md px-1.5 py-0.5 font-mono text-[0.82em] ${light ? 'bg-zinc-100 text-zinc-800' : 'bg-cyan-500/10 text-cyan-200'}`}
        >
          {children}
        </code>
      )
    },
    pre: ({ children }) => (
      <pre
        className={`my-3 overflow-x-auto rounded-xl border p-3.5 font-mono text-[0.8rem] leading-6 ${light ? 'border-zinc-200 bg-zinc-100 text-zinc-800' : 'border-slate-700/80 bg-slate-950/80 text-slate-200 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.06)]'}`}
      >
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div
        className={`my-3 overflow-x-auto rounded-xl border ${light ? 'border-zinc-200' : 'border-slate-700/80'}`}
      >
        <table className="w-full border-collapse text-left text-sm">{children}</table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className={light ? 'bg-zinc-100 text-zinc-800' : 'bg-slate-800/60 text-slate-200'}>
        {children}
      </thead>
    ),
    th: ({ children }) => (
      <th
        className={`border-b px-3 py-2 font-medium ${light ? 'border-zinc-200' : 'border-slate-700'}`}
      >
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td
        className={`border-b px-3 py-2 ${light ? 'border-zinc-200 text-zinc-700' : 'border-slate-800/80 text-slate-300'}`}
      >
        {children}
      </td>
    ),
  }
}

const markdownByTone: Record<'dark' | 'light', Components> = {
  dark: markdownComponents('dark'),
  light: markdownComponents('light'),
}

export const MarkdownContent = memo(function MarkdownContent({
  content,
  className = '',
  tone = 'dark',
}: Props) {
  return (
    <div className={`notion-md ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownByTone[tone]}>
        {withSoftBreaks(content)}
      </ReactMarkdown>
    </div>
  )
})
