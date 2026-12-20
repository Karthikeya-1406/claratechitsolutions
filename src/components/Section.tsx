import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Typewriter, introTiming, type TypeLine } from './Typewriter'
import { CONTACT } from '../data/contact'
import { useReveal } from '../lib/useReveal'

/** Mono eyebrow label with the skewed blue slash. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`mono ${dark ? 'text-brand-4' : 'text-muted'}`}>
      <span className="sl" />
      {children}
    </div>
  )
}

/** Two-line section headline: first line ink, second line gradient. */
export function SectionTitle({
  eyebrow,
  line1,
  line2,
  className = '',
}: {
  eyebrow: ReactNode
  line1: ReactNode
  line2: ReactNode
  className?: string
}) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`ant h-section mt-[18px] text-ink ${className}`}>
        {line1}
        <br />
        <span className="gt">{line2}</span>
      </h2>
    </>
  )
}

/** Pill badge with glowing dot that sits above every hero headline. */
export function HeroBadge({ children }: { children: ReactNode }) {
  return (
    <span className="pop mono inline-flex items-center gap-2 rounded-full border border-[rgba(156,194,255,.25)] bg-white/[.06] px-4 py-2 text-haze">
      <span className="size-[7px] shrink-0 rounded-full bg-brand-3 shadow-[0_0_10px_#5B95FF]" />
      {children}
    </span>
  )
}

/** Light body that rounds up over the dark hero. */
export function LightBody({ children }: { children: ReactNode }) {
  return <div className="relative z-[3] -mt-10 rounded-t-[36px] bg-mist pt-[calc(110*var(--u))]">{children}</div>
}

/** Dark hero used by every inner page: nav, badge, headline, intro, optional chips. */
export function PageHero({
  badge,
  line1,
  line2,
  intro,
  horizonTop,
  compact = false,
  children,
}: {
  badge: string
  line1: string
  line2: string
  intro: string
  horizonTop?: string
  /** Smaller headline for long titles (articles). */
  compact?: boolean
  children?: ReactNode
}) {
  const lines: TypeLine[] = [{ text: line1 }, ...(line2 ? [{ text: line2, gradient: true }] : [])]
  return (
    <section className="bg-hero relative overflow-hidden pb-[calc(170*var(--u))] text-white">
      <svg
        width="560"
        height="560"
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="pointer-events-none absolute top-[88px] right-0 hidden opacity-75 md:block md:max-lg:right-[-200px]"
        style={{ filter: 'drop-shadow(0 0 40px rgba(47,107,255,.8))' }}
      >
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9CC2FF" />
            <stop offset=".5" stopColor="#2F6BFF" />
            <stop offset="1" stopColor="#0B1640" />
          </linearGradient>
        </defs>
        <path d="M20 20h90l100 100-100 100H20l100-100z" fill="none" stroke="url(#cg)" strokeWidth="6" />
        <path d="M70 60h40l60 60-60 60H70l60-60z" fill="url(#cg)" opacity=".35" />
      </svg>
      <div className="hz" style={horizonTop ? { top: horizonTop } : { bottom: 'calc(125 * var(--u) - 700px)' }} />
      <Navbar />
      {/* Keyed by headline, so the intro replays when moving between two pages that share a layout */}
      <div key={line1 + line2} className="wrap relative z-[2] pt-[calc(90*var(--u))]" style={introTiming(lines)}>
        <HeroBadge>{badge}</HeroBadge>
        <Typewriter lines={lines} className={`ant mt-9 max-w-[900px] ${compact ? 'h-section' : 'h-hero'}`} />
        <p className="pop [--o:1] mt-7 max-w-[560px] text-lg leading-[1.6] text-dim">{intro}</p>
        {children && <div className="pop-kids mt-[34px] flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </section>
  )
}

/** Dark rounded call-to-action band with the glowing horizon. */
export function CtaBand({
  eyebrow,
  line1,
  line2,
  text,
  primary = 'Book Free Consultation',
  secondary = { label: 'Chat on WhatsApp', href: CONTACT.whatsapp },
}: {
  eyebrow: string
  line1: string
  line2: string
  text: string
  primary?: string
  secondary?: { label: string; href: string }
}) {
  const ref = useReveal<HTMLElement>('h2')
  const external = secondary.href.startsWith('http')
  return (
    <section ref={ref} className="bg-band relative mx-3 mb-[calc(120*var(--u))] overflow-hidden rounded-[32px] px-5 pt-[calc(100*var(--u))] pb-[calc(180*var(--u))] text-center text-white sm:mx-6 sm:px-8">
      <div className="hz" style={{ top: '74%' }} />
      <div className="relative">
        <div data-reveal="fade" data-delay="300">
          <Eyebrow dark>{eyebrow}</Eyebrow>
        </div>
        <h2 data-reveal="pop" className="ant h-band mx-auto mt-[18px]">
          {line1}
          <br />
          <span className="gt">{line2}</span>
        </h2>
        <p data-reveal="fade" data-delay="380" className="mx-auto mt-[22px] max-w-[520px] text-[17px] leading-[1.6] text-dim">
          {text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link data-reveal="wipe-right" data-delay="650" to="/contact" className="pill bg-white px-[26px] py-4 text-ink">
            {primary} <span>→</span>
          </Link>
          {external ? (
            <a
              data-reveal="pop"
              data-delay="1000"
              href={secondary.href}
              target="_blank"
              rel="noreferrer"
              className="pill border-[1.5px] border-[rgba(156,194,255,.5)] px-6 py-[15px] text-white hover:text-white"
            >
              {secondary.label}
            </a>
          ) : (
            <Link
              data-reveal="pop"
              data-delay="1000"
              to={secondary.href}
              className="pill border-[1.5px] border-[rgba(156,194,255,.5)] px-6 py-[15px] text-white hover:text-white"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

/** Simple tag list. */
export function Tags({
  items,
  dark,
  popFrom,
}: {
  items: string[]
  dark?: boolean
  /** Inside a `useReveal` section: pop the tags in one by one, starting after this many ms. */
  popFrom?: number
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t, i) => (
        <span
          key={t}
          data-reveal={popFrom === undefined ? undefined : 'pop'}
          data-delay={popFrom === undefined ? undefined : popFrom + i * 70}
          className={dark ? 'tag-dark' : 'tag-light'}
        >
          {t}
        </span>
      ))}
    </div>
  )
}
