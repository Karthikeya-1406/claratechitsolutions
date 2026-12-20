import { useEffect, useRef } from 'react'

/** Default delay between items that come into view together. Heading + 5 cards: 5 gaps + the 0.7s `grow-in` = 0.95s. */
const STAGGER = 50

/**
 * Scroll-in animation: put the returned ref on a section and mark children with
 * `data-reveal` set to "pop", "grow", "fade", "slide", "slide-left", "drop", "deal", "emerge", "wipe-down", "wipe-up"
 * or "wipe-right"
 * (styles in index.css). The section itself can have one too. Each plays once, when
 * it enters the screen.
 *
 * Items that come into view together follow each other `stagger` ms apart, plus any `data-delay`.
 * For a fixed order, pass `trigger`, a selector inside the section: when that element comes
 * into view (or is already scrolled past), every item starts after its own `data-delay` in ms.
 *
 * A block inside the section that has its own ref from this hook needs `data-reveal-scope`,
 * so the outer one leaves its items alone.
 *
 * Items are only hidden from here, so without JavaScript, or with
 * reduced motion on, everything is simply visible.
 */
export function useReveal<T extends HTMLElement>(trigger?: string, stagger = STAGGER) {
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
      // "deal": start centred on the first sibling, or on the element marked `data-deal-from` if
      // the section has one, wherever the layout has put each card at this screen size.
      const first = root.querySelector('[data-deal-from]') ?? el.parentElement?.firstElementChild
      if (el.dataset.reveal === 'deal' && first instanceof HTMLElement) {
        const x = first.offsetLeft + first.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2)
        const y = first.offsetTop + first.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2)
        el.style.setProperty('--from', `${x}px ${y}px`)
      }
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
          const el = e.target as HTMLElement
          show(el, i * stagger + Number(el.dataset.delay ?? 0))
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
  }, [trigger, stagger])
  return ref
}
