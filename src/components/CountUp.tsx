import { useEffect, useRef } from 'react'

const DURATION = 1200

/**
 * Counts every number in `value` up from 0 when it scrolls into view, then stops on the
 * exact text given ("150+", "24/7"). The final value is what's in the page itself, so
 * search engines, no-JavaScript and reduced-motion visitors just see that.
 */
export function CountUp({ value, delay = 300 }: { value: string; /** ms after it comes into view */ delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const draw = (progress: number) => {
      el.textContent = value.replace(/\d+/g, (n) => String(Math.round(Number(n) * progress)))
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        const begin = performance.now() + delay
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - begin) / DURATION))
          if (t === 1) {
            el.textContent = value
            return
          }
          draw(1 - (1 - t) ** 3)
          raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      // Counts as seen when already scrolled past, so it can't be left at 0.
      { rootMargin: '100000px 0px -15% 0px' },
    )
    draw(0)
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [value, delay])
  return <span ref={ref}>{value}</span>
}
