#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const INPUT = process.argv[2]
const OUTPUT = process.argv[3]
const LIMIT = Number(process.argv[4] ?? 500)

if (!INPUT || !OUTPUT) {
  console.error('Usage: node convert-sudheerj-interview.mjs <readme.md> <output.md> [limit]')
  process.exit(1)
}

const raw = fs.readFileSync(INPUT, 'utf8')

function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

function sanitizeAnswer(text) {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\*\*\[⬆ Back to Top\]\(#table-of-contents\)\*\*/g, '')
    .replace(/\[⬆ Back to Top\]\(#table-of-contents\)/g, '')
    .replace(/^#{1,2}\s+/gm, (match) => '#'.repeat(Math.min(match.trim().length, 3)) + ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function normalizeCodeFences(text) {
  return text.replace(/^```(\w+)/gm, '```')
}

const SENIOR_KEYWORDS = [
  'proxy',
  'weakref',
  'finalizationregistry',
  'atomics',
  'sharedarraybuffer',
  'tail call',
  'prototype pollution',
  'performance api',
  'mutation observer',
  'intersection observer',
  'structuredclone',
  'temporal api',
  'reflect api',
  'async iterator',
  'generator function',
  'bundle size',
  'lazy loading',
  'singleton pattern',
  'custom error class',
  'abortcontroller',
  'promise.allsettled',
  'symbol.iterator',
  'tagged template',
  'floating point precision',
  'method chaining',
  'top-level await',
  'private class field',
  'logical assignment',
  'observable',
  'rxjs',
  'microtask',
  'macrotask',
  'event loop',
  'debounce',
  'throttle',
  'deep copy',
  'deep clone',
  'currying',
  'memoization',
  'polyfill',
  'tree shaking',
  'service worker',
  'web worker',
  'indexeddb',
  'pwa',
  'shadowing',
  'illegal shadowing',
  'promise.any',
  'bigint',
  'globalthis',
  'weakmap',
  'weakset',
]

const JUNIOR_KEYWORDS = [
  'what is',
  'what are',
  'what does',
  'who created',
  'why do you need',
  'why do we need',
  'difference between ==',
  'null and undefined',
  'typeof',
  'hoisting',
  'var and let',
  'let and var',
  'arrow function',
  'callback function',
  'callback hell',
  'iife',
  'strict mode',
  'json',
  'cookie',
  'local storage',
  'session storage',
  'event bubbling',
  'event capturing',
  'settimeout',
  'setinterval',
  'bom',
  'dom',
  'case-sensitive',
  'compiled or interpreted',
  'first class function',
  'first order function',
  'higher order function',
  'unary function',
  'pure function',
  '== and ===',
  'slice and splice',
  'null value',
  'undefined property',
  'promise',
  'closure',
  'prototype chain',
  'hoisting',
  'eval',
  'isnan',
  'global variables',
]

function inferLevel(title, num) {
  const text = title.toLowerCase()

  if (SENIOR_KEYWORDS.some((keyword) => text.includes(keyword))) return 'senior'
  if (JUNIOR_KEYWORDS.some((keyword) => text.includes(keyword))) return 'junior'
  if (num <= 100) return 'junior'
  if (num >= 420) return 'senior'
  return 'middle'
}

const questionRe = /^(\d+)\.\s+###\s+(.+)$/gm
const matches = [...raw.matchAll(questionRe)]

if (matches.length < LIMIT) {
  console.error(`Found only ${matches.length} questions, requested ${LIMIT}`)
  process.exit(1)
}

const header = `<!--
Формат файла для страницы /interview

# Категория
## Текст вопроса

- id: стабильный-id
- tags: тег-1, тег-2         (необязательно)
- level: junior|middle|senior  (необязательно)

Ответ — обычный markdown.
Внутри ответа не используй # и ## — только ### и ниже.
Между вопросами можно ставить ---, парсер его пропустит.

Источник: https://github.com/sudheerj/javascript-interview-questions (${LIMIT} вопросов)
-->

# JavaScript

`

const blocks = []

for (let i = 0; i < LIMIT; i += 1) {
  const match = matches[i]
  const num = Number(match[1])
  const title = match[2].trim()
  const start = match.index + match[0].length
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length
  let answer = raw.slice(start, end)
  answer = sanitizeAnswer(answer)
  answer = normalizeCodeFences(answer)

  const id = `sudheerj-js-${String(num).padStart(3, '0')}`
  const slug = slugify(title)
  const level = inferLevel(title, num)

  blocks.push(`## ${title}

- id: ${id}
- tags: javascript, ${slug.slice(0, 40)}
- level: ${level}

${answer}

---`)
}

const output = header + blocks.join('\n\n') + '\n'
fs.mkdirSync(path.dirname(OUTPUT), { recursive: true })
fs.writeFileSync(OUTPUT, output, 'utf8')

console.log(`Wrote ${LIMIT} questions to ${OUTPUT}`)
console.log(`Size: ${(output.length / 1024).toFixed(1)} KB`)
