import { useId, useState } from 'react'

export type FaqItem = { q: string; a: string }

/** Accordion styled like the design: first item open, gradient "−" when open. */
export function Faq({
  items,
  revealAfter,
}: {
  items: FaqItem[]
  /** Inside a `useReveal` section: unfold the items one by one, starting after this many ms. */
  revealAfter?: number
}) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        return (
          <div
            key={item.q}
            data-reveal={revealAfter === undefined ? undefined : 'wipe-down'}
            data-delay={revealAfter === undefined ? undefined : revealAfter + i * 130}
            className="border-b border-line-2 py-[22px]"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-ink"
            >
              <span className="ant text-xl sm:text-2xl">{item.q}</span>
              <span
                className={`flex size-[34px] shrink-0 items-center justify-center rounded-full ${
                  isOpen ? 'bg-[linear-gradient(135deg,#4D8DFF,#2F6BFF)] text-white' : 'border border-line-2'
                }`}
                aria-hidden="true"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {/* Always in the HTML (hidden when closed) so search engines can read every answer. */}
            <p id={panelId} hidden={!isOpen} className="mt-3.5 text-base leading-[1.6] text-body">
              {item.a}
            </p>
          </div>
        )
      })}
    </div>
  )
}
