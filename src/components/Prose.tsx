import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** Inline formatting: **bold** and [text](url). Internal links use the router. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = `${key}-${i++}`
    if (m[1]) out.push(<strong key={k} className="font-semibold text-ink">{m[1]}</strong>)
    else if (m[3].startsWith('/'))
      out.push(
        <Link key={k} to={m[3]} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
          {m[2]}
        </Link>,
      )
    else
      out.push(
        <a key={k} href={m[3]} target="_blank" rel="noreferrer" className="font-semibold text-brand underline underline-offset-4">
          {m[2]}
        </a>,
      )
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/** Renders the small markdown subset used in data/articles.ts. */
export function Prose({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/)
  return (
    <div className="text-[17px] leading-[1.75] text-body">
      {blocks.map((raw, bi) => {
        const b = raw.trim()
        const k = `b${bi}`
        if (b.startsWith('### ')) return <h3 key={k} className="ant mt-10 text-[26px] leading-[1.15] text-ink">{inline(b.slice(4), k)}</h3>
        if (b.startsWith('## ')) return <h2 key={k} className="ant mt-14 text-[34px] leading-[1.1] text-ink sm:text-[40px]">{inline(b.slice(3), k)}</h2>
        const lines = b.split('\n').map((l) => l.trim())
        if (lines.every((l) => l.startsWith('- ')))
          return (
            <ul key={k} className="mt-5 flex list-disc flex-col gap-2 pl-6 marker:text-brand">
              {lines.map((l, li) => <li key={li}>{inline(l.slice(2), `${k}-${li}`)}</li>)}
            </ul>
          )
        if (lines.every((l) => /^\d+\.\s/.test(l)))
          return (
            <ol key={k} className="mt-5 flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-brand">
              {lines.map((l, li) => <li key={li}>{inline(l.replace(/^\d+\.\s/, ''), `${k}-${li}`)}</li>)}
            </ol>
          )
        return <p key={k} className="mt-5">{inline(lines.join(' '), k)}</p>
      })}
    </div>
  )
}
