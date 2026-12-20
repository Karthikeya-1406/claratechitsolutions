import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { CLIENTS } from '../data/clients'
import { ClientMarkers, type Size } from './ClientMarkers'

type MapData = typeof import('../data/worldMap')

const W = 1000
const H = 500
const MAX_ZOOM = 9
/** The map returns to the world once the mouse is this far outside the zoomed country (frame is W wide)... */
const LEAVE = 60
/** ...and this much further out than the closest it has been. */
const RETREAT = 80

type MapBox = [number, number, number, number]

/** The part of India to zoom to: the south, where the clients are. North-west and south-east corners. */
const SOUTH_INDIA: [number, number][] = [[20.5, 73.5], [8, 84]]

/** Scale and offset that centre a country in the frame, `fill` being how much of the frame it takes up. */
function viewFor(box?: MapBox, fill = 0.62, max = MAX_ZOOM) {
  if (!box) return { k: 1, x: 0, y: 0 }
  const [bx, by, bw, bh] = box
  const k = Math.max(1, Math.min(max, fill / Math.max(bw / W, bh / H)))
  return { k, x: W / 2 - k * (bx + bw / 2), y: H / 2 - k * (by + bh / 2) }
}

/**
 * Glass world map for the dark dotted frame. The listed countries are lit and have a pin;
 * pointing at one or clicking it zooms to it, and "World view" or moving
 * the mouse well away from it goes back.
 * The shapes are only downloaded when the map gets close to the screen.
 */
export function WorldMap({
  places,
  selected,
  onSelect,
  onHover,
}: {
  places: { id: string; t: string }[]
  selected: string | null
  onSelect: (id: string | null) => void
  onHover: (id: string | null) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapData | null>(null)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        import('../data/worldMap').then(setMap).catch(() => {})
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const [size, setSize] = useState<Size | null>(null)
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  let box = selected ? map?.COUNTRIES[selected]?.box : undefined
  let view = viewFor(box)
  if (map && selected === 'india') {
    const [[x1, y1], [x2, y2]] = SOUTH_INDIA.map(map.project)
    box = [x1, y1, x2 - x1, y2 - y1]
    view = viewFor(box, 0.9, 14)
  }

  // Closest the mouse has been to the zoomed country. It can start far out, when coming down from
  // the list or pointing at Alaska, and that alone shouldn't count as leaving.
  const closest = useRef(Infinity)
  // While a client's card is open, the map stays put wherever the mouse goes in the frame
  const cardOpen = useRef(false)
  useEffect(() => {
    closest.current = Infinity
  }, [selected])
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !box || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    // Mouse position in map units; the map is as wide as the frame and centred in it.
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top - r.height / 2) / r.width) * W + H / 2
    const away = Math.max(Math.abs(x - W / 2) - (box[2] * view.k) / 2, Math.abs(y - H / 2) - (box[3] * view.k) / 2)
    closest.current = Math.min(closest.current, Math.max(away, 0))
    onHover(!cardOpen.current && away > LEAVE && away > closest.current + RETREAT ? null : selected)
  }
  // Map units to pixels in the frame: the reverse of onMove
  const toFrame = ([x, y]: [number, number], { w, h }: Size) => ({
    x: ((x * view.k + view.x) / W) * w,
    y: h / 2 + ((y * view.k + view.y - H / 2) / W) * w,
  })
  const clients = selected ? CLIENTS[selected] : undefined
  // Divided by the zoom, so the glass keeps the same thickness on screen
  const depth = { transform: `translate(${0.8 / view.k}px, ${2.2 / view.k}px)` }

  return (
    <div ref={ref} onPointerMove={onMove} className="absolute inset-0 flex items-center justify-center">
      {map && (
        <div className="world-map relative aspect-[2/1] w-full shrink-0">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            <defs>
              {/* Bands of light across the whole map, like a reflection on a pane of glass */}
              <linearGradient id="wm-glass" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="500">
                <stop offset="0" stopColor="#bcd4ff" stopOpacity=".34" />
                <stop offset=".28" stopColor="#5b95ff" stopOpacity=".12" />
                <stop offset=".44" stopColor="#cfe0ff" stopOpacity=".36" />
                <stop offset=".5" stopColor="#7fadff" stopOpacity=".16" />
                <stop offset=".74" stopColor="#5b95ff" stopOpacity=".14" />
                <stop offset=".86" stopColor="#bcd4ff" stopOpacity=".32" />
                <stop offset="1" stopColor="#5b95ff" stopOpacity=".12" />
              </linearGradient>
              <linearGradient id="wm-lit" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#9cc2ff" stopOpacity=".85" />
                <stop offset="1" stopColor="#2f6bff" stopOpacity=".6" />
              </linearGradient>
            </defs>
            <g className="wm-zoom" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}>
              {/* Offset copy underneath: gives the glass its thickness */}
              <path d={map.REST} fillRule="evenodd" className="wm-depth" style={depth} />
              <path d={map.REST} fillRule="evenodd" className="wm-land" />
              {places.map(({ id }) => {
                const c = map.COUNTRIES[id]
                return (
                  c && (
                    <g
                      key={id}
                      className={`wm-country ${selected === id ? 'on' : ''}`}
                      onClick={() => onSelect(id)}
                      // Only from the world view: once zoomed, countries slide under a still mouse and would
                      // set each other off. "move" rather than "enter", as that fires without moving the mouse.
                      onPointerMove={(e) => e.pointerType === 'mouse' && !selected && onHover(id)}
                      onPointerLeave={(e) => e.pointerType === 'mouse' && !selected && onHover(null)}
                    >
                      <path d={c.d} fillRule="evenodd" className="wm-depth" style={depth} />
                      <path d={c.d} fillRule="evenodd" className="wm-lit" />
                    </g>
                  )
                )
              })}
            </g>
          </svg>
          {places.map(({ id, t }, i) => {
            const c = map.COUNTRIES[id]
            if (!c) return null
            const style = {
              left: `${((c.pin[0] * view.k + view.x) / W) * 100}%`,
              top: `${((c.pin[1] * view.k + view.y) / H) * 100}%`,
              '--i': i,
            } as CSSProperties
            // Where clients have their own markers, they replace the country's pin. The HQ always stays.
            const replaced = id === selected && clients && id !== 'india'
            return <span key={id} title={t} className={`wm-pin ${id === 'india' ? 'hq' : ''} ${replaced ? 'off' : ''}`} style={style} />
          })}
        </div>
      )}
      {selected && map && size && clients && (
        <ClientMarkers
          key={selected}
          clients={clients.list}
          country={clients.country}
          toScreen={(at) => toFrame(map.project(at), size)}
          keepClear={selected === 'india' ? [toFrame(map.COUNTRIES.india.pin, size)] : []}
          lines={selected === 'india'}
          size={size}
          onOpenChange={(open) => (cardOpen.current = open)}
        />
      )}
      {selected && map && (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="absolute top-4 right-4 cursor-pointer rounded-full border border-[rgba(156,194,255,.35)] bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:top-5 sm:right-5"
        >
          ← World view
        </button>
      )}
    </div>
  )
}
