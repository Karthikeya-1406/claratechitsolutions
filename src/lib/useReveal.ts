import { useEffect, useRef } from 'react'

/** Delay between items that come into view together. Heading + 5 cards: 5 gaps + the 0.7s `grow-in` = 0.95s. */
const STAGGER = 50

/**
 * Scroll-in animation: put the returned ref on a section and mark children with
 * `data-reveal` set to "pop", "grow", "fade", "slide", "drop", "emerge", "wipe-down" or "wipe-right"
 * (styles in index.css). The section itself can have one too. Each plays once, when
 * it enters the screen.
 *
 * For a fixed order, pass `trigger`, a selector inside the section: when that element comes
 * into view (or is already scrolled past), every item starts after its own `data-delay` in ms.
 *
 * A block inside the section that has its own ref from this hook needs `data-reveal-scope`,
 * so the outer one leaves its items alone.
 *
 * Items are only hidden from here, so without JavaScript, or with
 * reduced motion on, everything is simply visible.
 */
export function useReveal<T extends HTMLElement>(trigger?: string) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = ref.current
    const marked = [root, ...root.querySelectorAll<HTMLElement>('[data-reveal]')].filter((el) => el.dataset.reveal)
    const items = marked.filter((el) => {
      const scope = el.closest('[data-reveal-scope]')
      return !scope || scope.contains(root)
    })
    const show = (el: HTMLElement, delay: number) => {
      el.style.animationDelay = `${delay}ms`
      el.dataset.state = 'in'
    }
    const start = trigger ? root.querySelector(trigger) : null
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (!visible.length) return
        if (start) {
          items.forEach((el) => show(el, Number(el.dataset.delay ?? 0)))
          io.disconnect()
          return
        }
        visible.forEach((e, i) => {
          show(e.target as HTMLElement, i * STAGGER)
          io.unobserve(e.target)
        })
      },
      { rootMargin: `${start ? 100000 : 0}px 0px -15% 0px` },
    )
    for (const el of items) {
      el.dataset.state = 'wait'
      if (!start) io.observe(el)
    }
    if (start) io.observe(start)
    return () => {
      io.disconnect()
      for (const el of items) delete el.dataset.state
    }
  }, [trigger])
  return ref
}
