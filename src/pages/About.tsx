import { SiteFooter } from '../components/Footer'
import { CtaBand, Eyebrow, LightBody, PageHero, SectionTitle } from '../components/Section'
import { CountUp } from '../components/CountUp'
import { Icon, type IconName } from '../components/Icon'
import { useReveal } from '../lib/useReveal'

const REGIONS = [
  { n: '01', t: 'India (HQ)', d: 'Hyderabad engineering team serving clients globally.', active: true },
  { n: '02', t: 'United States', d: 'Scalable solutions for high-growth tech firms.' },
  { n: '03', t: 'United Kingdom', d: 'Modern digital systems for fintech and enterprise leaders.' },
  { n: '04', t: 'UAE', d: 'Cloud and intelligent workflow ecosystems.' },
]

const MAP_DOTS = [
  { left: '70%', top: '44%', hq: true },
  { left: '22%', top: '38%' },
  { left: '47%', top: '30%' },
  { left: '62%', top: '46%' },
]

const PILLARS: { icon: IconName; iconColor: string; title: string; text: string; box: string; textColor: string }[] = [
  {
    icon: 'target',
    iconColor: '#9CC2FF',
    title: 'Precision',
    text: 'Zero tolerance for error in architecture. Stability is the foundation of innovation.',
    box: 'dk min-h-[320px]',
    textColor: 'text-dim',
  },
  {
    icon: 'bulb',
    iconColor: '#2F6BFF',
    title: 'Innovation',
    text: 'Constant R&D in AI, cloud and high-performance systems.',
    box: 'wc min-h-[280px]',
    textColor: 'text-muted',
  },
  {
    icon: 'shield',
    iconColor: '#fff',
    title: 'Integrity',
    text: 'Transparency in how we handle data, relationships and technical debt.',
    box: 'min-h-[360px] bg-[linear-gradient(140deg,#1A3FBF,#2F6BFF_60%,#5B95FF)] text-white shadow-[0_14px_34px_rgba(47,107,255,.35)]',
    textColor: 'text-ice',
  },
]

/** Grows up from its bottom edge, then its contents pop in. Starts when the title is in view. */
function PillarCard({ p, wait }: { p: (typeof PILLARS)[number]; wait: number }) {
  const ref = useReveal<HTMLDivElement>('.ant')
  return (
    <div
      ref={ref}
      data-reveal-scope
      data-reveal="wipe-up"
      data-delay={wait}
      className={`flex flex-col justify-between gap-6 rounded-[28px] p-8 [--wipe-radius:28px] ${p.box}`}
    >
      <div data-reveal="pop" data-delay={wait + 600}>
        <Icon name={p.icon} size={34} color={p.iconColor} />
      </div>
      <div>
        <div data-reveal="pop" data-delay={wait + 700} className="ant text-[40px]">{p.title}</div>
        <p data-reveal="pop" data-delay={wait + 800} className={`mt-2.5 text-[15px] leading-[1.55] ${p.textColor}`}>{p.text}</p>
      </div>
    </div>
  )
}

export default function About() {
  const storyRef = useReveal<HTMLElement>('[data-reveal]')
  const founderRef = useReveal<HTMLDivElement>('[data-reveal]')
  const pillarsRef = useReveal<HTMLElement>()
  const lifeRef = useReveal<HTMLElement>()
  const lifeCardsRef = useReveal<HTMLDivElement>('[data-reveal="deal"] .ant')
  const presenceRef = useReveal<HTMLElement>()
  // Waits for the last row, so the card the rows come out of is on screen too.
  const regionsRef = useReveal<HTMLDivElement>('[data-reveal="slide-left"]:last-child')
  return (
    <>
      <PageHero
        badge="About — Claratech IT Solutions"
        line1="Humanizing"
        line2="high-performance engineering."
        intro="We bridge the gap between visionary ideas and technical reality. Headquartered in Hyderabad, India."
        horizonTop="80%"
      />

      <LightBody>
        {/* 01 Our story */}
        <section ref={storyRef} id="story" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <Eyebrow>01 — Our story</Eyebrow>
          </div>
          <div className="mt-7 flex flex-wrap items-stretch gap-7">
            <div className="min-w-0 flex-[1_1_560px]">
              <div data-reveal="pop" data-delay="80" className="ant text-[34px] leading-[1.08] sm:text-[clamp(38px,min(4.4vw,7.8vh),64px)]">
                "We don’t just build software.
                <br />
                <span className="gt">We architect the digital future of businesses.”</span>
              </div>
              <p data-reveal="fade" data-delay="450" className="mt-[26px] max-w-[560px] text-[17px] leading-[1.65] text-body">
                [Founding story — two lines on why Claratech started and the problem it set out to solve.]
              </p>
            </div>
            <div
              ref={founderRef}
              data-reveal-scope
              data-reveal="fade"
              data-delay="350"
              className="dk relative flex min-h-[360px] min-w-0 flex-[1_1_320px] flex-col justify-end overflow-hidden rounded-[28px] p-7"
            >
              <div className="hz" style={{ top: '60%', left: '-40%', width: '180%', height: 400 }} />
              <div data-reveal="pop" data-delay="800" className="mono absolute top-7 left-7 flex size-[84px] items-center justify-center rounded-full border border-[rgba(156,194,255,.35)] bg-white/[.08]">
                Photo
              </div>
              <div className="relative">
                <div data-reveal="pop" data-delay="900" className="ant text-[28px]">[Founder name]</div>
                <div data-reveal="pop" data-delay="980" className="mono mt-1.5 text-brand-4">Founder &amp; [Title]</div>
                <p data-reveal="pop" data-delay="1060" className="mt-3 text-[15px] leading-[1.55] text-dim">“[One-line founder message.]”</p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 What we believe */}
        <section ref={pillarsRef} id="pillars" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="02 — What we believe" line1="Three pillars." line2="Every line of code." />
          </div>
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] items-end gap-5">
            {PILLARS.map((p, i) => (
              <PillarCard key={p.title} p={p} wait={i * 120} />
            ))}
          </div>
        </section>

        {/* 03 Global presence */}
        <section ref={presenceRef} id="presence" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <SectionTitle eyebrow="03 — Global presence" line1="Built in Hyderabad." line2="Trusted across 4 countries." />
          </div>
          <div ref={regionsRef} data-reveal-scope className="mt-12 flex flex-wrap items-stretch gap-7">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col">
              {REGIONS.map((r, i) => (
                <div key={r.n} data-reveal="slide-left" data-delay={700 + i * 130} className="flex items-start gap-[22px] border-b border-line-2 py-[22px]">
                  <span className={`ant text-[44px] leading-none ${r.active ? 'text-brand' : 'text-[#C2CAD9]'}`}>{r.n}</span>
                  <div>
                    <div className="ant text-[26px]">{r.t}</div>
                    <p className="mt-1.5 text-[15px] text-muted">{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div
              data-reveal="grow"
              data-delay="100"
              className="dk relative z-[5] min-h-[420px] min-w-0 flex-[1_1_480px] overflow-hidden rounded-[28px]"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(156,194,255,.22) 1.2px,transparent 1.4px),radial-gradient(70% 70% at 70% 50%,rgba(47,107,255,.35),rgba(47,107,255,0) 70%),linear-gradient(160deg,#121B36,#070B16)',
                backgroundSize: '14px 14px,100% 100%,100% 100%',
              }}
            >
              {MAP_DOTS.map((d) => (
                <span
                  key={d.left + d.top}
                  className={`absolute size-3.5 rounded-full shadow-[0_0_0_6px_rgba(47,107,255,.25),0_0_24px_#2F6BFF] ${
                    d.hq ? 'bg-white' : 'bg-brand-3'
                  }`}
                  style={{ left: d.left, top: d.top }}
                />
              ))}
              <span className="mono absolute bottom-[22px] left-6 text-brand-4">HQ · Hyderabad, India</span>
            </div>
          </div>
        </section>

        {/* 04 Life at Claratech */}
        <section ref={lifeRef} id="life" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="04 — Life at Claratech" line1="A culture of" line2="continuous evolution." />
          </div>
          <div ref={lifeCardsRef} data-reveal-scope className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div data-reveal="grow" data-delay="100" className="dk relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[28px] p-[34px] md:col-span-2">
              <div className="hz" style={{ top: '281px', left: '-30%', width: '160%', height: 420 }} />
              <div className="relative">
                <div className="ant text-[38px]">Continuous Evolution</div>
                <p className="mt-2.5 max-w-[440px] text-[15px] leading-[1.55] text-dim">
                  Weekly Deep Dive sessions where engineers share breakthroughs in emerging tech.
                </p>
              </div>
            </div>
            <div data-reveal="deal" data-delay="700" className="wc flex flex-col justify-between gap-6 rounded-[28px] p-[34px]">
              <Icon name="users" size={34} color="#2F6BFF" />
              <div>
                <div className="ant text-[32px]">Engineering Mentorship</div>
                <p className="mt-2 text-[15px] text-muted">Learning alongside experienced engineers.</p>
              </div>
            </div>
            {[
              ['[150+]', 'Solutions delivered'],
              ['[99%]', 'Client satisfaction'],
              ['[X]+', 'Years building'],
            ].map(([v, l], i) => (
              <div key={l} data-reveal="deal" data-delay={820 + i * 120} className="wc rounded-[28px] p-[34px]">
                <div className="ant gt text-[72px] leading-none">
                  <CountUp value={v} delay={900 + i * 120} />
                </div>
                <div className="mono mt-2.5 text-muted">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <CtaBand
          eyebrow="Join our journey"
          line1="Partner with us,"
          line2="or build with us."
          text="Looking for an engineering partner or a place to do your best work? It starts with a conversation."
          primary="Partner With Us"
          secondary={{ label: 'View Open Roles ↗', href: '/contact' }}
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
