import { useEffect, useRef } from 'react'

/** Crossfade length in seconds. Keep equal to the `.loop-vid` transition in index.css. */
const FADE = 0.25

/**
 * Seamless background video loop.
 *
 * A plain `<video loop>` can hitch at the loop point while the decoder restarts.
 * The clip repeats exactly every `cycle` seconds and then runs on for about a second
 * of the same frames as its start. Two copies are stacked: when the visible one
 * reaches `cycle`, the hidden one starts from 0 (the same picture) and takes over
 * with a very short fade, so the handoff can't be seen. `loop` stays on both as a
 * fallback if the script can't run or play() is refused.
 */
export type VideoSource = { src: string; media?: string }

export function LoopVideo({
  sources,
  poster,
  cycle,
  className = '',
}: {
  /** First matching source wins, e.g. a small file for phones before the full-size one. */
  sources: VideoSource[]
  /** Still frame shown until the video can play. */
  poster?: string
  /** Seconds after which the clip's picture repeats. The file must run at least 0.5s past this. */
  cycle: number
  className?: string
}) {
  const first = useRef<HTMLVideoElement>(null)
  const second = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const vids = [first.current, second.current]
    if (!vids[0] || !vids[1]) return
    const [a, b] = vids as [HTMLVideoElement, HTMLVideoElement]
    const pair = [a, b]

    // Visitors who ask for less motion get a still frame.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      a.pause()
      return
    }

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
      if (!switching && !disabled && active.currentTime >= cycle) {
        switching = true
        const next = pair[1 - current]
        if (next.currentTime !== 0) next.currentTime = 0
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
              // Rewind now, so the first frame is decoded and ready for the next handoff.
              active.currentTime = 0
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
  }, [cycle])

  const list = sources.map((s) => <source key={s.src} src={s.src} media={s.media} type={s.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />)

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
