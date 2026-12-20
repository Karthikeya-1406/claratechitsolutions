import { useEffect, useRef } from 'react'

/** Blend length at the loop point, in seconds. The file must run longer than `cycle` + FADE. */
const FADE = 0.6

/**
 * Seamless background video loop.
 *
 * A plain `<video loop>` can hitch at the loop point, and swapping two visible `<video>` layers
 * can flash dark for a moment. So two invisible copies of the clip are painted onto one canvas
 * that never goes away. The clip repeats every `cycle` seconds and then runs on for about a
 * second: when the playing copy reaches `cycle`, the other starts from 0 (the same picture) and
 * is blended in on top. If a frame isn't ready, the canvas simply keeps its last picture.
 * The still poster sits underneath, and stays if the video can't play.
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
  poster: string
  /** Seconds after which the clip's picture repeats. The file must run about 1s past this. */
  cycle: number
  className?: string
}) {
  const first = useRef<HTMLVideoElement>(null)
  const second = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const a = first.current
    const b = second.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!a || !b || !canvas || !ctx) return
    // Visitors who ask for less motion keep the still poster.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let active = a
    let next = b
    let blending = false
    let disabled = false
    let alive = true
    let visible = true
    let raf = 0

    a.play().catch(() => {})
    // The second copy only starts downloading once the first can play, so it never competes with page load.
    const warm = () => {
      b.preload = 'auto'
      b.load()
    }
    if (a.readyState >= 4) warm()
    else a.addEventListener('canplaythrough', warm, { once: true })

    const paint = (video: HTMLVideoElement, alpha: number) => {
      if (video.readyState < 2 || alpha <= 0) return
      ctx.globalAlpha = alpha
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!blending && !disabled && active.currentTime >= cycle) {
        blending = true
        next.play().catch(() => {
          // Playback refused: fall back to the native `loop` on the copy that is playing.
          if (!alive) return
          disabled = true
          blending = false
        })
      }
      // Follows the new copy's own clock, so a slow start delays the blend instead of breaking it.
      const mix = blending ? Math.min(1, next.currentTime / FADE) : 0

      if (visible && active.readyState >= 2) {
        if (canvas.width !== active.videoWidth) {
          canvas.width = active.videoWidth
          canvas.height = active.videoHeight
        }
        if (mix < 1) paint(active, 1)
        paint(next, mix)
        canvas.style.opacity = '1'
      }

      if (mix === 1) {
        const old = active
        active = next
        next = old
        blending = false
        old.pause()
        // Rewind now, so the first frame is decoded and ready for the next blend.
        old.currentTime = 0
      }
    }
    raf = requestAnimationFrame(tick)

    // No need to paint while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    return () => {
      alive = false
      io.disconnect()
      a.removeEventListener('canplaythrough', warm)
      cancelAnimationFrame(raf)
      a.pause()
      b.pause()
    }
  }, [cycle])

  const list = sources.map((s) => <source key={s.src} src={s.src} media={s.media} type={s.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />)

  return (
    <div aria-hidden="true" className={`pointer-events-none isolate ${className}`}>
      <video ref={first} muted loop playsInline preload="auto" className="loop-vid">
        {list}
      </video>
      <video ref={second} muted loop playsInline preload="none" className="loop-vid">
        {list}
      </video>
      <img src={poster} alt="" fetchPriority="high" className="loop-layer" />
      <canvas ref={canvasRef} className="loop-layer opacity-0 transition-opacity duration-500" />
    </div>
  )
}
