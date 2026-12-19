import { Fragment, type CSSProperties } from 'react'

export type TypeLine = { text: string; gradient?: boolean }

/** Pause before the first letter, and the longest the typing itself may take (ms). Together: under 1 second. */
const START = 100
const MAX_TYPING = 850
const count = (lines: TypeLine[]) => lines.reduce((n, l) => n + Array.from(l.text).length, 0)
/** Milliseconds per letter: 45, or faster when the headline would run past MAX_TYPING. */
const speed = (lines: TypeLine[]) => Math.min(45, MAX_TYPING / Math.max(1, count(lines)))

/**
 * Put this style on an element that contains both the headline and the `.pop` items.
 * It tells the pop-ins when typing has finished (see "Hero intro" in index.css).
 */
export const introTiming = (lines: TypeLine[]) =>
  ({
    '--type-start': `${START}ms`,
    '--type-step': `${speed(lines)}ms`,
    '--type-end': `${START + count(lines) * speed(lines)}ms`,
  }) as CSSProperties

/**
 * Headline that types itself out, on page load (heroes) or, with `onScroll` inside a
 * `useReveal` section, when that section's reveal starts. CSS only: every letter is in the page from the
 * start (for search engines, and so the layout never shifts) and is revealed in turn.
 */
export function Typewriter({
  lines,
  className = '',
  as: Tag = 'h1',
  onScroll = false,
}: {
  lines: TypeLine[]
  className?: string
  as?: 'h1' | 'h2'
  onScroll?: boolean
}) {
  const total = count(lines)
  let i = 0
  return (
    <Tag aria-label={lines.map((l) => l.text).join(' ')} data-reveal={onScroll ? 'type' : undefined} className={className}>
      {lines.map((line, n) => (
        <Fragment key={n}>
          {n > 0 && <br />}
          <span className={line.gradient ? 'gt gt-typing' : undefined}>
            {Array.from(line.text).map((ch) => {
              const at = i++
              return (
                <span key={at} className={at === total - 1 ? 'ch ch-last' : 'ch'} style={{ '--i': at } as CSSProperties}>
                  {ch}
                </span>
              )
            })}
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
