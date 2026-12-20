import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Client } from '../data/clients'

type Point = { x: number; y: number }
export type Size = { w: number; h: number }
type Box = Point & Size

/**
 * Moves logos apart until none overlap, each staying as near to its true spot as it can.
 * `fixed` boxes (such as the HQ pin) don't move and are kept clear. x / y are box centres.
 */
function spread(anchors: Box[], fixed: Box[], gap: number, frame: Size): Box[] {
  // A tiny different nudge each, so logos on the same spot have a direction to part in
  const boxes = anchors.map((a, i) => ({ ...a, x: a.x + Math.cos(i * 2.4), y: a.y + Math.sin(i * 2.4) }))
  const part = (p: Box, q: Box, share: number) => {
    const dx = p.x - q.x || 0.01
    const dy = p.y - q.y || 0.01
    const ox = (p.w + q.w) / 2 + gap - Math.abs(dx)
    const oy = (p.h + q.h) / 2 + gap - Math.abs(dy)
    if (ox <= 0 || oy <= 0) return
    // Straight away from each other, just until they clear, but gently enough not to leap
    const push = Math.min(ox / Math.abs(dx), oy / Math.abs(dy), 6 / Math.hypot(dx, dy)) * share
    p.x += dx * push
    p.y += dy * push
    if (share < 1) {
      q.x -= dx * push
      q.y -= dy * push
    }
  }
  for (let n = 0; n < 900; n++) {
    boxes.forEach((p, i) => {
      // Pulled back to the true spot, except in the last rounds, which only settle the spacing
      if (n < 500) {
        p.x += (anchors[i].x - p.x) * 0.03
        p.y += (anchors[i].y - p.y) * 0.03
      }
      for (let j = i + 1; j < boxes.length; j++) part(p, boxes[j], 0.5)
      fixed.forEach((f) => part(p, f, 1))
      p.x = Math.min(Math.max(p.x, p.w / 2 + gap), frame.w - p.w / 2 - gap)
      p.y = Math.min(Math.max(p.y, p.h / 2 + gap), frame.h - p.h / 2 - gap)
    })
  }
  return boxes
}

/** Top left for the card: close to its logo, covering as few other logos as it can. */
function placeCard(logo: Box, others: Box[], card: Size, frame: Size): Point {
  const edge = 10
  let best = { x: edge, y: edge }
  let bestCost = Infinity
  for (let a = 0; a < 24; a++) {
    const ux = Math.cos((a / 24) * 2 * Math.PI)
    const uy = Math.sin((a / 24) * 2 * Math.PI)
    // Just far enough that the card clears the logo, then further out
    const clear = Math.min(((card.w + logo.w) / 2 + 8) / Math.max(Math.abs(ux), 1e-6), ((card.h + logo.h) / 2 + 8) / Math.max(Math.abs(uy), 1e-6))
    for (let out = 0; out <= 160; out += 16) {
      const x = Math.min(Math.max(logo.x + ux * (clear + out) - card.w / 2, edge), frame.w - card.w - edge)
      const y = Math.min(Math.max(logo.y + uy * (clear + out) - card.h / 2, edge), frame.h - card.h - edge)
      const covers = (b: Box) => Math.abs(b.x - x - card.w / 2) < (b.w + card.w) / 2 && Math.abs(b.y - y - card.h / 2) < (b.h + card.h) / 2
      const far = Math.hypot(x + card.w / 2 - logo.x, y + card.h / 2 - logo.y)
      const onButton = x + card.w > frame.w - 150 && y < 64
      const cost = far + (covers(logo) ? 4000 : 0) + others.filter(covers).length * 60 + (onButton ? 300 : 0)
      if (cost < bestCost) {
        bestCost = cost
        best = { x, y }
      }
    }
  }
  return best
}

/**
 * Small client logos on the zoomed country. Clicking one opens a card with its name and town;
 * clicking it again, clicking elsewhere or Escape closes it. Logos too close together are spread
 * apart; `lines` ties each back to its real location. Give it a `key` per country, so it starts fresh on each.
 */
export function ClientMarkers({
  clients,
  country,
  toScreen,
  keepClear,
  lines,
  size,
  onOpenChange,
}: {
  clients: Client[]
  country: string
  /** Latitude / longitude to pixels in the frame, at the current zoom */
  toScreen: (at: [number, number]) => Point
  /** Points in the frame the logos must not cover */
  keepClear: Point[]
  /** Draw a thin line from each logo to its real location */
  lines: boolean
  size: Size
  /** Called with true while a card is open, so the map can stay on this country */
  onOpenChange: (open: boolean) => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)
  // The last client opened keeps its card while it fades out
  const [last, setLast] = useState<string | null>(null)

  const small = size.w < 640
  const { placed, fixed } = useMemo(() => {
    const list = clients.filter((c): c is Client & { at: [number, number] } => c.at !== null)
    const square = small ? { w: 27, h: 27 } : { w: 46, h: 46 }
    const wide = small ? { w: 44, h: 22 } : { w: 76, h: 38 }
    const anchors = list.map((c) => ({ ...toScreen(c.at), ...(c.wide ? wide : square) }))
    const fixed = keepClear.map((p) => ({ ...p, w: small ? 14 : 24, h: small ? 14 : 24 }))
    // The "World view" button in the top right corner
    fixed.push({ x: size.w - 76, y: 34, w: 124, h: 40 })
    const boxes = spread(anchors, fixed, small ? 3 : 6, size)
    return { placed: list.map((client, i) => ({ client, anchor: anchors[i], box: boxes[i] })), fixed }
    // The zoom is fixed for a country, so only the frame's size changes the layout
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clients, size.w, size.h])

  const toggle = (id: string) => {
    setActive(active === id ? null : id)
    setLast(id)
  }

  useEffect(() => {
    if (!active) return
    onOpenChange(true)
    const outside = (e: globalThis.PointerEvent) => {
      if (!(e.target instanceof Element) || !root.current?.contains(e.target)) setActive(null)
    }
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      onOpenChange(false)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only opening and closing matter
  }, [active])

  const shown = placed.find((p) => p.client.id === last)
  // Taller when there is a website button or a line about the work
  const extra = shown && (shown.client.site || shown.client.work) ? (small ? 32 : 40) : 0
  const card = small ? { w: 148, h: 136 + extra } : { w: 188, h: 172 + extra }
  const spot = shown && placeCard(shown.box, [...placed.filter((p) => p !== shown).map((p) => p.box), ...fixed], card, size)

  return (
    <div ref={root} className="wm-clients pointer-events-none absolute inset-0">
      {lines && (
        <svg className="absolute inset-0 size-full" aria-hidden="true">
          {placed.map(({ client, anchor, box }) => (
            <g key={client.id} className={`wm-link ${active === client.id ? 'on' : ''}`}>
              <line x1={anchor.x} y1={anchor.y} x2={box.x} y2={box.y} />
              <circle cx={anchor.x} cy={anchor.y} r="1.5" />
            </g>
          ))}
        </svg>
      )}
      {placed.map(({ client, box }) => (
        <button
          key={client.id}
          type="button"
          aria-label={`${client.name}, ${client.city}, ${country}`}
          aria-expanded={active === client.id}
          className={`wm-client ${active === client.id ? 'on' : ''}`}
          style={{ left: box.x - box.w / 2, top: box.y - box.h / 2, width: box.w, height: box.h }}
          onClick={() => toggle(client.id)}
        >
          <img src={`/clients/${client.logo}.webp`} alt="" draggable={false} className="size-full object-contain" />
        </button>
      ))}
      {shown && spot && (
        <div
          key={shown.client.id}
          inert={!active}
          className={`wm-card ${active ? 'open' : ''} absolute flex flex-col items-center justify-center rounded-2xl border border-[rgba(156,194,255,.35)] bg-night/85 px-3 text-center shadow-[0_0_30px_rgba(47,107,255,.35)] backdrop-blur-md`}
          style={
            {
              left: spot.x,
              top: spot.y,
              width: card.w,
              height: card.h,
              // Grows out of its logo
              transformOrigin: `${shown.box.x - spot.x}px ${shown.box.y - spot.y}px`,
            } as CSSProperties
          }
        >
          <img src={`/clients/${shown.client.logo}.webp`} alt="" className={`w-full object-contain ${small ? 'h-[66px]' : 'h-[86px]'}`} />
          <span className={`mt-2 font-semibold text-white ${small ? 'text-xs leading-[1.2]' : 'text-sm leading-[1.25]'}`}>{shown.client.name}</span>
          <span className={`mt-1 text-brand-4 ${small ? 'text-[11px]' : 'text-xs'}`}>
            {shown.client.city}, {country}
          </span>
          {shown.client.site ? (
            <a
              href={shown.client.site}
              target="_blank"
              rel="noreferrer"
              className={`mt-2.5 rounded-full bg-white font-semibold text-ink transition-colors hover:bg-brand-4 ${small ? 'px-3 py-1 text-[11px]' : 'px-4 py-1.5 text-xs'}`}
            >
              Visit website ↗
            </a>
          ) : (
            shown.client.work && (
              <span className={`mt-2.5 rounded-full border border-[rgba(156,194,255,.35)] bg-white/[.08] text-haze ${small ? 'px-3 py-1 text-[11px]' : 'px-4 py-1.5 text-xs'}`}>
                {shown.client.work}
              </span>
            )
          )}
        </div>
      )}
    </div>
  )
}
