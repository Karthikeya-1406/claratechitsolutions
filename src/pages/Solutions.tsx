import { Link } from 'react-router-dom'
import { landingBySlug, landingPath } from '../data/landing'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { Icon, type IconName } from '../components/Icon'
import { MiniWindow } from '../components/MiniWindow'
import { Step } from '../components/Step'
import { useReveal } from '../lib/useReveal'

type Service = {
  id: string
  n: string
  title: string
  tagline: string
  tags: string[]
  bestFor: string
  /** Landing pages for this service (see data/landing.ts). */
  pages: string[]
  icon: IconName
  dark: boolean
}

const SERVICES: Service[] = [
  {
    id: 's1',
    pages: ['custom-software-development', 'mobile-app-development'],
    n: '01',
    title: 'Software Development',
    tagline: 'Apps your customers and team actually use.',
    tags: ['Web Apps', 'Android', 'iOS', 'Cross-Platform', 'SaaS', 'Custom Software'],
    bestFor: 'Startups and growing businesses',
    icon: 'code',
    dark: true,
  },
  {
    id: 's2',
    pages: ['erp-software-development', 'crm-software-development'],
    n: '02',
    title: 'Enterprise Solutions',
    tagline: 'One system to run your whole operation.',
    tags: ['ERP', 'CRM', 'Business Digitization', 'Workflow Automation'],
    bestFor: 'Businesses outgrowing Excel',
    icon: 'database',
    dark: false,
  },
  {
    id: 's3',
    pages: ['ai-development'],
    n: '03',
    title: 'AI & Data',
    tagline: 'Turn your data into decisions.',
    tags: ['AI Applications', 'ML & DL', 'Data Analytics', 'Data Engineering', 'Data Science', 'Intelligent Automation'],
    bestFor: 'Teams with data but no insight',
    icon: 'star',
    dark: true,
  },
  {
    id: 's4',
    pages: ['business-process-automation'],
    n: '04',
    title: 'Automation',
    tagline: 'Work that runs while you sleep.',
    tags: ['WhatsApp Bots', 'WhatsApp Automation', 'AI Chatbots', 'Process Automation'],
    bestFor: 'High-volume customer queries',
    icon: 'chat',
    dark: false,
  },
  {
    id: 's5',
    pages: ['website-development', 'seo-services'],
    n: '05',
    title: 'Web & Ecommerce',
    tagline: 'Websites that bring customers, not just visits.',
    tags: ['Custom Ecommerce', 'Business Websites', 'Static & Dynamic Sites', 'SEO', 'GEO'],
    bestFor: 'Brands selling or generating leads online',
    icon: 'cart',
    dark: true,
  },
]

const ANCHORS = [
  ['#s1', '01 Software'],
  ['#s2', '02 Enterprise'],
  ['#s3', '03 AI & Data'],
  ['#s4', '04 Automation'],
  ['#s5', '05 Web & Ecommerce'],
]

/**
 * The card pops in, then its contents follow. Text and picture have their own triggers,
 * because on phones they are stacked and one can still be off screen.
 */
function ServiceCard({ s }: { s: Service }) {
  const cardRef = useReveal<HTMLDivElement>()
  const textRef = useReveal<HTMLDivElement>('[data-reveal]')
  const visualRef = useReveal<HTMLDivElement>('[data-reveal]')
  const text = (
    <div ref={textRef} data-reveal-scope className="min-w-0 flex-[1_1_420px] p-7 sm:p-11">
      <div data-reveal="fade" data-delay="350" className={`mono ${s.dark ? 'text-brand-4' : 'text-brand'}`}>{s.n} / Service</div>
      <div data-reveal="fade" data-delay="430" className={`ant mt-3 text-[36px] leading-[1.05] sm:text-[44px] ${s.dark ? 'text-white' : 'text-ink'}`}>
        {s.title}
      </div>
      <p data-reveal="fade" data-delay="510" className={`mt-3 mb-[22px] text-lg leading-[1.5] ${s.dark ? 'text-dim' : 'text-body'}`}>
        {s.tagline}
      </p>
      <div data-reveal="fade" data-delay="590">
        <Tags items={s.tags} dark={s.dark} />
      </div>
      <div data-reveal="fade" data-delay="670" className={`mt-[22px] text-sm ${s.dark ? 'text-brand-4' : 'text-muted'}`}>
        Best for: <b className={s.dark ? 'text-white' : 'text-ink'}>{s.bestFor}</b>
      </div>
      <div data-reveal="fade" data-delay="750" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
        {s.pages.map(landingBySlug).map(
          (l) =>
            l && (
              <Link key={l.slug} to={landingPath(l)} className={s.dark ? 'text-brand-4 hover:text-white' : 'text-brand hover:text-ink'}>
                {l.label} →
              </Link>
            ),
        )}
      </div>
      <Link
        data-reveal="wipe-right"
        data-delay="900"
        to="/contact"
        className={`pill mt-6 px-[22px] py-[13px] ${s.dark ? 'bg-white text-ink' : 'btn-grad text-white hover:text-white'}`}
      >
        Discuss this service <span>→</span>
      </Link>
    </div>
  )
  const visual = (
    <div
      ref={visualRef}
      data-reveal-scope
      data-reveal="grow"
      data-delay="350"
      className={`relative m-4 flex min-h-[300px] min-w-0 flex-[1_1_380px] items-center justify-center overflow-hidden rounded-[22px] ${
        s.dark ? 'grad-ice' : 'panel-dark'
      }`}
    >
      <div data-reveal="grow" data-delay="650" className="flex w-full justify-center">
        <MiniWindow icon={s.icon} title={s.title} />
      </div>
      <div data-reveal="fade" data-delay="950" className="stk top-[18px] right-[18px] rotate-[8deg]">
        <Icon name={s.icon} size={34} color="#9CC2FF" />
      </div>
    </div>
  )
  return (
    <div
      ref={cardRef}
      id={s.id}
      data-reveal-scope
      data-reveal="pop"
      className={`flex scroll-mt-6 flex-wrap items-center overflow-hidden rounded-[30px] ${s.dark ? 'dk' : 'wc'}`}
    >
      {s.dark ? (
        <>
          {text}
          {visual}
        </>
      ) : (
        <>
          {visual}
          {text}
        </>
      )}
    </div>
  )
}

/** "Not sure what you need?" card: grows in, then its contents pop in together. */
function GoalCard({ icon, title, match }: { icon: IconName; title: string; match: string }) {
  const ref = useReveal<HTMLAnchorElement>('[data-reveal]')
  return (
    <Link
      ref={ref}
      data-reveal-scope
      data-reveal="grow"
      data-delay="300"
      to="/contact"
      className="wc block rounded-[26px] p-[30px] transition-transform hover:-translate-y-1"
    >
      <div data-reveal="pop" data-delay="850">
        <Icon name={icon} color="#2F6BFF" />
      </div>
      <div data-reveal="pop" data-delay="850" className="ant mt-4 text-[30px]">{title}</div>
      <div data-reveal="pop" data-delay="850" className="mono mt-3.5 text-brand">{match}</div>
    </Link>
  )
}

export default function Solutions() {
  const problemRef = useReveal<HTMLElement>(undefined, 200)
  const buildRef = useReveal<HTMLElement>()
  const goalRef = useReveal<HTMLElement>()
  const runRef = useReveal<HTMLElement>()
  const runStepsRef = useReveal<HTMLDivElement>('[data-reveal]')
  return (
    <>
      <PageHero
        badge="Solutions — what we build"
        line1="Software, AI & automation"
        line2="services in Hyderabad."
        intro="Five capabilities. One team that takes your idea from the first call to a live product."
      >
        {ANCHORS.map(([href, label]) => (
          <a key={href} href={href} className="mono chip-dark hover:text-white">
            {label}
          </a>
        ))}
      </PageHero>

      <LightBody>
        {/* 01 The real problem */}
        <section ref={problemRef} className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <SectionTitle
              eyebrow="01 — The real problem"
              line1="Most businesses don’t need more software."
              line2="They need the right software."
            />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: 'briefcase', t: 'Off-the-shelf tools don’t fit', d: 'You bend your business to the software.' },
              { icon: 'database', t: 'Data lives everywhere', d: 'Excel, WhatsApp, notebooks — nothing connects.' },
              { icon: 'users', t: 'Teams stuck on repeat', d: 'Hours lost to tasks a system could do.' },
            ].map((c) => (
              <div key={c.t} data-reveal="fade" className="wc rounded-[26px] p-7">
                <Icon name={c.icon as IconName} color="#2F6BFF" />
                <div className="ant mt-4 text-[28px]">{c.t}</div>
                <p className="mt-2 text-[15px] leading-[1.55] text-muted">{c.d}</p>
              </div>
            ))}
            <div data-reveal="pop" className="dk relative overflow-hidden rounded-[26px] p-7">
              <div className="hz" style={{ top: '70%', left: '-40%', width: '180%', height: 400 }} />
              <div className="relative">
                <div className="mono text-brand-4">Our answer</div>
                <div className="ant mt-3.5 text-[34px] leading-[1.1]">
                  Custom-built.
                  <br />
                  <span className="gt">Made to fit.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 What we build */}
        <section ref={buildRef} className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="02 — What we build" line1="Five capabilities." line2="One engineering team." />
          </div>
          <div className="mt-12 flex flex-col gap-6">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} s={s} />
            ))}
          </div>
        </section>

        {/* 03 Not sure */}
        <section ref={goalRef} className="wrap pb-[calc(110*var(--u))] text-center">
          <div data-reveal="pop">
            <SectionTitle eyebrow="03 — Not sure what you need?" line1="Start with your goal." line2="We’ll match the solution." />
          </div>
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5 text-left">
            {[
              { icon: 'target', t: 'I want more leads', m: '→ Web & Ecommerce + Automation' },
              { icon: 'rocket', t: 'I want less manual work', m: '→ Enterprise + Automation' },
              { icon: 'bulb', t: 'I want smarter decisions', m: '→ AI & Data' },
            ].map((g) => (
              <GoalCard key={g.t} icon={g.icon as IconName} title={g.t} match={g.m} />
            ))}
          </div>
        </section>

        {/* 04 How every project runs */}
        <section ref={runRef} className="wrap pb-[calc(120*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="04 — How every project runs" line1="Four steps." line2="Zero surprises." />
          </div>
          <div ref={runStepsRef} data-reveal-scope className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            <Step n="01" t="Discover" d="We learn your business, users and goals." variant="dark" reveal="grow" delay={300} />
            <Step n="02" t="Design" d="Premium UI/UX, prototyped before we code." reveal="deal" delay={900} />
            <Step n="03" t="Develop" d="Agile sprints, scalable code, constant QA." reveal="deal" delay={1030} />
            <Step n="04" t="Deploy" d="Cloud launch, analytics and post-live scaling." variant="royal" reveal="deal" delay={1160} />
          </div>
        </section>

        <CtaBand
          eyebrow="Let’s talk"
          line1="Tell us the problem."
          line2="We’ll design the solution."
          text="Free consultation. No obligation. We reply within [X] hours."
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
