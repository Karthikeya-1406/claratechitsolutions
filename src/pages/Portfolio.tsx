import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { type IconName } from '../components/Icon'
import { MiniWindow } from '../components/MiniWindow'

const FILTERS = ['All', 'AI', 'Automation', 'Ecommerce', 'Luxury Brands', 'Corporate'] as const
type Filter = (typeof FILTERS)[number]

type Project = {
  name: string
  kicker: string
  desc: string
  tags: string[]
  icon: IconName
  bg: 'night' | 'ice' | 'royal'
  categories: Filter[]
}

const PROJECTS: Project[] = [
  { name: 'Gemraksha', kicker: 'Luxury ecommerce', desc: 'Premium store for high-value luxury products.', tags: ['Ecommerce', 'Luxury Retail'], icon: 'gem', bg: 'night', categories: ['Ecommerce', 'Luxury Brands'] },
  { name: 'MindScan', kicker: 'AI · Computer vision', desc: 'AI that reads emotional patterns and visual behaviour.', tags: ['AI', 'Emotion Recognition'], icon: 'star', bg: 'ice', categories: ['AI'] },
  { name: 'Restaurant CRM + WhatsApp Bot', kicker: 'CRM · Automation', desc: 'Orders, customers and follow-ups on autopilot.', tags: ['CRM', 'WhatsApp'], icon: 'chat', bg: 'royal', categories: ['Automation'] },
  { name: 'P_AACRS', kicker: 'Enterprise AI', desc: 'AI-assisted workflows for complex organisations.', tags: ['Automation', 'Government Systems'], icon: 'shield', bg: 'night', categories: ['AI', 'Automation'] },
  { name: 'KDL Balaji', kicker: 'Commerce infrastructure', desc: 'Systems for operations and product distribution.', tags: ['Commerce', 'Operations'], icon: 'truck', bg: 'ice', categories: ['Ecommerce'] },
  { name: 'Dharaam', kicker: 'Scalable ecommerce', desc: 'A retail platform built to grow without breaking.', tags: ['Ecommerce', 'Scalability'], icon: 'cart', bg: 'royal', categories: ['Ecommerce'] },
  { name: 'SpaceOak Interiors', kicker: 'Luxury interiors', desc: 'A visual-first site for a premium interior brand.', tags: ['Luxury Brand', 'Visual Design'], icon: 'home', bg: 'night', categories: ['Luxury Brands'] },
  { name: 'CNC Bespoke Designers', kicker: 'Bespoke craftsmanship', desc: 'Elegant showcase for bespoke design work.', tags: ['Luxury Brand', 'Identity'], icon: 'bulb', bg: 'ice', categories: ['Luxury Brands'] },
  { name: 'Kavi Consulting Inc', kicker: 'Corporate platform', desc: 'Corporate presence built for credibility.', tags: ['Corporate', 'Consulting'], icon: 'briefcase', bg: 'royal', categories: ['Corporate'] },
]

const BG: Record<Project['bg'], string> = {
  night:
    'bg-[radial-gradient(90%_90%_at_80%_100%,rgba(47,107,255,.6),rgba(47,107,255,0)_60%),linear-gradient(160deg,#121B36,#070B16)]',
  ice: 'grad-ice',
  royal: 'bg-[linear-gradient(135deg,#1A3FBF,#2F6BFF_60%,#5B95FF)]',
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="wc flex flex-col rounded-[26px] p-3.5">
      <div className={`relative flex h-[200px] items-end justify-center overflow-hidden rounded-[18px] ${BG[p.bg]}`}>
        <MiniWindow icon={p.icon} title={p.name} compact />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-2.5 pt-[18px] pb-2.5">
        <div className="mono text-[10px] text-brand">{p.kicker}</div>
        <div className="ant text-[28px] leading-[1.05]">{p.name}</div>
        <p className="m-0 text-[15px] leading-[1.5] text-muted">{p.desc}</p>
        <Tags items={p.tags} />
        <Link to="/contact" className="mt-auto pt-2 text-sm font-semibold">
          View case study →
        </Link>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))

  return (
    <>
      <PageHero
        badge="Portfolio — selected work"
        line1="Our work."
        line2="Real products, real impact."
        intro="Software, AI and web projects built for brands across India and beyond."
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f)
              document.getElementById('work')?.scrollIntoView()
            }}
            aria-pressed={filter === f}
            className={`mono cursor-pointer rounded-full px-3.5 py-[9px] ${
              filter === f ? 'bg-white text-ink' : 'chip-dark hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </PageHero>

      <LightBody>
        <section id="work" className="wrap scroll-mt-6 pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="01 — Selected work" line1="Nine projects." line2="Built to perform." />
          {filter !== 'All' && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="mono text-muted">
                Showing {shown.length} · {filter}
              </span>
              <button type="button" onClick={() => setFilter('All')} className="mono cursor-pointer text-brand underline">
                Show all
              </button>
            </div>
          )}
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
            {shown.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
          <p className="mono mt-5 text-[10px] text-muted">[Replace previews with real project screenshots]</p>
        </section>

        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle
            eyebrow="02 — Featured case study"
            line1="Restaurant CRM + WhatsApp Bot."
            line2="From chaos to autopilot."
          />
          <div className="dk relative mt-12 overflow-hidden rounded-[30px] p-7 sm:p-11">
            <div className="hz" style={{ top: '266.55px' }} />
            <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-7">
              <div>
                <div className="mono text-brand-4">The challenge</div>
                <div className="ant mt-3 text-[28px]">Orders and customers scattered across calls and chats.</div>
              </div>
              <div>
                <div className="mono text-brand-4">The solution</div>
                <div className="ant mt-3 text-[28px]">One CRM with a WhatsApp bot that replies, records and follows up.</div>
              </div>
              <div>
                <div className="mono text-brand-4">The result</div>
                <div className="ant gt mt-2 text-[56px]">[X%]</div>
                <p className="mt-1.5 text-[15px] text-dim">[Result metric — e.g. faster replies, more repeat orders]</p>
              </div>
            </div>
            <div className="relative mt-[30px]">
              <Tags dark items={['WhatsApp API', 'Automated workflows', 'CRM architecture', 'Customer lifecycle automation']} />
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="Next project"
          line1="Your project could be"
          line2="next."
          text="Tell us what you want to build. We’ll show you how."
          primary="Start a Project"
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
