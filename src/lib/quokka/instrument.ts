/**
 * Lightweight Quokka-style instrumentation without Babel.
 * Heuristic line transforms: coverage marks, value capture, console remapping.
 */

const STRUCTURAL_ONLY = /^[{}();,[\]]+$/
const COMMENT_LINE = /^\s*(\/\/|\/\*|\*|\*\/)/
const BLOCK_OPENERS =
  /\b(function|class|if|else|for|while|do|switch|try|catch|finally|with)\b/

function stripTrailingComment(code: string): { code: string; comment: string } {
  let inStr: '"' | "'" | '`' | null = null
  let escaped = false
  for (let i = 0; i < code.length; i++) {
    const ch = code[i]
    if (inStr) {
      if (escaped) {
        escaped = false
        continue
      }
      if (ch === '\\') {
        escaped = true
        continue
      }
      if (ch === inStr) inStr = null
      continue
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch
      continue
    }
    if (ch === '/' && code[i + 1] === '/') {
      return { code: code.slice(0, i).trimEnd(), comment: code.slice(i) }
    }
  }
  return { code: code.trimEnd(), comment: '' }
}

function endsWithOpenBlock(code: string): boolean {
  const t = code.trimEnd()
  return t.endsWith('{') || t.endsWith(',') || t.endsWith('(') || t.endsWith('[')
}

function isSkippableLine(trimmed: string): boolean {
  if (!trimmed) return true
  if (COMMENT_LINE.test(trimmed)) return true
  if (STRUCTURAL_ONLY.test(trimmed)) return true
  return false
}

function wrapConsoleCalls(line: string, lineNum: number): string {
  return line.replace(
    /\bconsole\.(log|info|warn|error|debug)\s*\(/g,
    `__q.log(${lineNum}, '$1', `,
  )
}

function shouldCaptureExpression(code: string): boolean {
  const t = code.trim()
  if (!t) return false
  if (BLOCK_OPENERS.test(t) && endsWithOpenBlock(t)) return false
  if (/^(import|export|throw|break|continue|debugger)\b/.test(t)) return false
  if (t.startsWith('case ') || t.startsWith('default:') || t === 'default')
    return false
  if (endsWithOpenBlock(t)) return false
  return true
}

export function instrumentQuokkaCode(source: string): {
  code: string
  lineCount: number
} {
  const lines = source.split('\n')
  const out: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1
    const raw = lines[i]
    const trimmed = raw.trim()

    if (isSkippableLine(trimmed)) {
      out.push(raw)
      continue
    }

    const { code: body, comment } = stripTrailingComment(raw)
    const working = wrapConsoleCalls(body, lineNum)
    const indent = working.match(/^\s*/)?.[0] ?? ''
    const content = working.slice(indent.length)
    const commentSuffix = comment ? ` ${comment.trim()}` : ''

    // const/let/var name = expr
    const decl = content.match(
      /^(const|let|var)\s+([A-Za-z_$][\w$]*)(\s*=\s*)(.+?)(;?)$/,
    )
    if (decl && shouldCaptureExpression(decl[4])) {
      const [, kind, name, eq, expr, semi] = decl
      out.push(
        `${indent}__q.mark(${lineNum}); ${kind} ${name}${eq}__q.val(${lineNum}, ${expr}, ${JSON.stringify(name)})${semi || ''}${commentSuffix}`,
      )
      continue
    }

    // name = expr (simple assignment, not == / ===)
    const assign = content.match(/^([A-Za-z_$][\w$]*)(\s*=\s*)(.+?)(;?)$/)
    if (
      assign &&
      !content.includes('===') &&
      !content.includes('!==') &&
      !content.includes('==') &&
      !content.includes('!=')
    ) {
      const [, name, eq, expr, semi] = assign
      if (shouldCaptureExpression(expr)) {
        out.push(
          `${indent}__q.mark(${lineNum}); ${name}${eq}__q.val(${lineNum}, ${expr}, ${JSON.stringify(name)})${semi || ''}${commentSuffix}`,
        )
        continue
      }
    }

    // return expr
    const ret = content.match(/^return\s+(.+?)(;?)$/)
    if (ret && shouldCaptureExpression(ret[1])) {
      const [, expr, semi] = ret
      out.push(
        `${indent}__q.mark(${lineNum}); return __q.val(${lineNum}, ${expr})${semi || ''}${commentSuffix}`,
      )
      continue
    }

    // Expression statement — capture value (map/reduce/regex experiments)
    if (
      shouldCaptureExpression(content) &&
      !BLOCK_OPENERS.test(content) &&
      !/^(const|let|var|function|class|if|else|for|while|do|switch|try|catch|finally)\b/.test(
        content,
      ) &&
      !content.includes('__q.')
    ) {
      const semi = content.endsWith(';') ? ';' : ''
      const expr = semi ? content.slice(0, -1) : content
      out.push(
        `${indent}__q.mark(${lineNum}); __q.val(${lineNum}, ( ${expr} ))${semi}${commentSuffix}`,
      )
      continue
    }

    out.push(`${indent}__q.mark(${lineNum}); ${content}${commentSuffix}`)
  }

  return {
    code: out.join('\n'),
    lineCount: lines.length,
  }
}

/** Runtime injected into the worker before user code. */
export const QUOKKA_RUNTIME = `
function __qCreate() {
  const cover = new Set();
  const values = Object.create(null);
  const vars = Object.create(null);
  const logs = [];
  let errorLine = null;

  function preview(value, depth) {
    depth = depth || 0;
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    var t = typeof value;
    if (t === 'string') {
      var s = JSON.stringify(value);
      return s.length > 80 ? s.slice(0, 77) + '…"' : s;
    }
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(value);
    if (t === 'function') return '[Function' + (value.name ? ' ' + value.name : '') + ']';
    if (t === 'symbol') return value.toString();
    if (value instanceof Error) return value.name + ': ' + value.message;
    if (value instanceof Date) return 'Date(' + value.toISOString() + ')';
    if (value instanceof RegExp) return String(value);
    if (Array.isArray(value)) {
      if (depth > 1) return 'Array(' + value.length + ')';
      var parts = [];
      var limit = Math.min(value.length, 8);
      for (var i = 0; i < limit; i++) parts.push(preview(value[i], depth + 1));
      if (value.length > limit) parts.push('…+' + (value.length - limit));
      return '[' + parts.join(', ') + ']';
    }
    if (t === 'object') {
      if (depth > 1) return '{…}';
      try {
        var keys = Object.keys(value);
        var oparts = [];
        var olimit = Math.min(keys.length, 6);
        for (var j = 0; j < olimit; j++) {
          var k = keys[j];
          oparts.push(k + ': ' + preview(value[k], depth + 1));
        }
        if (keys.length > olimit) oparts.push('…+' + (keys.length - olimit));
        return '{' + oparts.join(', ') + '}';
      } catch (e) {
        return Object.prototype.toString.call(value);
      }
    }
    return String(value);
  }

  function clone(value, depth, seen) {
    depth = depth || 0;
    if (value === null || value === undefined) return value;
    var t = typeof value;
    if (t === 'string' || t === 'number' || t === 'boolean') return value;
    if (t === 'bigint') return String(value) + 'n';
    if (t === 'function') return '[Function' + (value.name ? ' ' + value.name : '') + ']';
    if (t === 'symbol') return value.toString();
    if (value instanceof Error) {
      return { name: value.name, message: value.message, stack: value.stack };
    }
    if (value instanceof Date) return value.toISOString();
    if (value instanceof RegExp) return value.toString();
    if (depth > 4) return preview(value);
    if (!seen) seen = new WeakSet();
    if (typeof value === 'object') {
      if (seen.has(value)) return '[Circular]';
      seen.add(value);
    }
    if (Array.isArray(value)) {
      return value.slice(0, 50).map(function (v) { return clone(v, depth + 1, seen); });
    }
    if (t === 'object') {
      var out = {};
      var keys = Object.keys(value).slice(0, 40);
      for (var i = 0; i < keys.length; i++) {
        try {
          out[keys[i]] = clone(value[keys[i]], depth + 1, seen);
        } catch (e) {
          out[keys[i]] = '[Unreadable]';
        }
      }
      return out;
    }
    return preview(value);
  }

  return {
    cover: cover,
    values: values,
    vars: vars,
    logs: logs,
    get errorLine() { return errorLine; },
    setErrorLine: function (n) { errorLine = n; },
    mark: function (line) {
      cover.add(line);
    },
    val: function (line, value, name) {
      cover.add(line);
      values[line] = { preview: preview(value), value: clone(value) };
      if (name) {
        vars[name] = { preview: preview(value), value: clone(value), line: line };
      }
      return value;
    },
    log: function (line, level) {
      cover.add(line);
      var args = Array.prototype.slice.call(arguments, 2);
      var text = args.map(function (a) { return preview(a); }).join(' ');
      logs.push({ line: line, level: level, text: text });
      if (!values[line]) {
        values[line] = { preview: text, value: args.length === 1 ? clone(args[0]) : args.map(function (a) { return clone(a); }) };
      } else {
        values[line] = {
          preview: values[line].preview + '  ' + text,
          value: values[line].value,
        };
      }
    },
    preview: preview,
  };
}
`
