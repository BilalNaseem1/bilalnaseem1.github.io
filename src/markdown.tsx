import type { ReactNode } from 'react'

// Small Markdown subset used by the blog posts in src/posts.
export type Block =
  | { type: 'heading' | 'subheading' | 'paragraph' | 'note'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'figure'; caption: string; src?: string; alt: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'divider' }

const asset = (src: string) => (src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src)
const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()
    if (!trimmed) { i++; continue }
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++])
      i++
      blocks.push({ type: 'code', lang, code: code.join('\n') })
      continue
    }
    if (/^-{3,}$/.test(trimmed)) { blocks.push({ type: 'divider' }); i++; continue }
    if (trimmed.startsWith('### ')) { blocks.push({ type: 'subheading', text: trimmed.slice(4) }); i++; continue }
    if (trimmed.startsWith('## ')) { blocks.push({ type: 'heading', text: trimmed.slice(3) }); i++; continue }
    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
    if (image) { blocks.push({ type: 'figure', alt: image[1], caption: image[1], src: asset(image[2]) }); i++; continue }
    if (trimmed.startsWith('>')) {
      const text: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) text.push(lines[i++].trim().replace(/^>\s?/, ''))
      blocks.push({ type: 'note', text: text.join(' ') })
      continue
    }
    if (/^[-*] /.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) items.push(lines[i++].trim().slice(2))
      blocks.push({ type: 'list', items })
      continue
    }
    if (trimmed.startsWith('|') && lines[i + 1]?.trim().match(/^\|[\s|:-]+\|$/)) {
      const head = cells(trimmed)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]))
      blocks.push({ type: 'table', head, rows })
      continue
    }
    const text: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |```|>|[-*] |!\[|\||-{3,}$)/.test(lines[i].trim())) text.push(lines[i++].trim())
    blocks.push({ type: 'paragraph', text: text.join(' ') })
  }
  return blocks
}

// Inline formatting: `code`, **bold**, *italic*, [link](url).
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const pattern = /`([^`]+)`|\*\*(.+?)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    const key = index
    if (match[1] !== undefined) parts.push(<code key={key} className="rounded bg-chip px-1.5 py-0.5 font-mono text-[0.86em]">{match[1]}</code>)
    else if (match[2] !== undefined) parts.push(<strong key={key} className="font-semibold"><Inline text={match[2]}/></strong>)
    else if (match[3] !== undefined) parts.push(<em key={key}><Inline text={match[3]}/></em>)
    else {
      const external = /^https?:/.test(match[5])
      parts.push(<a key={key} href={match[5]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="font-medium text-accent underline underline-offset-2 hover:no-underline">{match[4]}</a>)
    }
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

export const readingTime = (source: string) => Math.max(1, Math.round(source.split(/\s+/).length / 220))
