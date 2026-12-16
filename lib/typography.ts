import type { Lang } from './types'

const NBSP = ' '

function typesetText(text: string, lang: Lang): string {
  // Paths and URLs are data, not copy
  if (/^(\/|https?:)/.test(text)) return text

  const fr = lang === 'fr'
  const common = text
    .replace(/(^|[\s(])'([^']+)'(?=[\s.,)]|$)/g, fr ? '$1“$2”' : '$1‘$2’')
    .replace(/"([^"]+)"/g, fr ? '« $1 »' : '“$1”')
    .replace(/'/g, '’')
    .replace(/\.\.\./g, '…')
    .replace(/(^|\s)-(?=\d)/g, '$1−')
  if (!fr) return common

  return common
    .replace(/« /g, `«${NBSP}`)
    .replace(/ (?=[:;?!%€»])/g, NBSP)
    .replace(/(\d)(?=[%€])/g, `$1${NBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
}

// Applies the typographic rules of each language to a whole content object: quotes,
// apostrophes, and the non-breaking spaces French needs. Content files stay easy to type.
export function typeset<T>(content: T, lang: Lang): T {
  if (typeof content === 'string') return typesetText(content, lang) as T
  if (Array.isArray(content)) return content.map((item) => typeset(item, lang)) as T
  if (content && typeof content === 'object') {
    return Object.fromEntries(Object.entries(content).map(([key, value]) => [key, typeset(value, lang)])) as T
  }
  return content
}
