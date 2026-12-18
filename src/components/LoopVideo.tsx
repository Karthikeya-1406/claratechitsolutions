import { useEffect, useRef } from 'react'

/** Crossfade length in seconds. Keep equal to the `.loop-vid` transition in index.css. */
const FADE = 1.5
/** Start the crossfade this much earlier than strictly needed, so it finishes before the clip ends. */
const LEAD = 0.2

/**
 * Seamless background video loop.
 *
 * A plain `<video loop>` stutters at the loop point (the decoder restarts, and the
 * last frame doesn't match the first). Here two copies of the same clip are stacked:
 * shortly before the visible one ends, the hidden one restarts from 0 and fades in
 * on top over FADE seconds, then the two swap roles. `loop` stays on both as a
 * fallback if the script can't run or play() is refused.
 */
export type VideoSource = { src: string; media?: string }

export function LoopVideo({
  sources,
  poster,
  className = '',
}: {
  /** First matching source wins, e.g. a small file for phones before the full-size one. */
  sources: VideoSource[]
  /** Still frame shown until the video can play. */
  poster?: string
  className?: string
}) {
  const first = useRef<HTMLVideoElement>(null)
  const second = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const vids = [first.current, second.current]
    if (!vids[0] || !vids[1]) return
    const [a, b] = vids as [HTMLVideoElement, HTMLVideoElement]
    const pair = [a, b]

    let current = 0
    let switching = false
    let disabled = false
    let alive = true
    let raf = 0
    let timer = 0

    a.play().catch(() => {})
    // The second copy only starts downloading once the first can play, so it never competes with page load.
    const warm = () => {
      b.preload = 'auto'
      b.load()
    }
    if (a.readyState >= 3) warm()
    else a.addEventListener('canplaythrough', warm, { once: true })

    const tick = () => {
      const active = pair[current]
      const remaining = active.duration - active.currentTime
      if (!switching && !disabled && Number.isFinite(remaining) && remaining <= FADE + LEAD) {
        switching = true
        const next = pair[1 - current]
        next.currentTime = 0
        next
          .play()
          .then(() => {
            if (!alive) return
            // The old copy stays fully visible underneath while the new one fades in on top,
            // so brightness doesn't dip halfway through the blend.
            active.classList.add('under')
            next.classList.add('active')
            timer = window.setTimeout(() => {
              active.classList.remove('active', 'under')
              active.pause()
              current = 1 - current
              switching = false
            }, FADE * 1000)
          })
          .catch(() => {
            // Autoplay refused: fall back to the native `loop` on the visible copy.
            disabled = true
          })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      alive = false
      a.removeEventListener('canplaythrough', warm)
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  const list = sources.map((s) => <source key={s.src} src={s.src} media={s.media} type="video/mp4" />)

  return (
    <div aria-hidden="true" className={`pointer-events-none isolate ${className}`}>
      <video ref={first} autoPlay muted loop playsInline preload="auto" poster={poster} className="loop-vid active">
        {list}
      </video>
      <video ref={second} muted loop playsInline preload="none" className="loop-vid">
        {list}
      </video>
    </div>
  )
}
