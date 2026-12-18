import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { Icon, type IconName } from '../components/Icon'
import { INDUSTRY_LANDINGS, landingPath } from '../data/landing'

type Industry = {
  n: string
  title: string
  icon: IconName
  challenge: string
  builds: string[]
  related: string
  work: string
  dark: boolean
  /** Landing page slug (see data/landing.ts). */
  page?: string
}

const INDUSTRIES: Industry[] = [
  {
    n: '01',
    title: 'Jewellery & Luxury',
    page: 'jewellery-software',
    icon: 'gem',
    challenge: 'Selling high-value products online needs trust.',
    builds: ['Luxury ecommerce', 'Product catalogs', 'Secure checkout'],
    related: 'Luxury ecommerce',
    work: 'Gemraksha',
    dark: true,
  },
  {
    n: '02',
    title: 'Restaurants',
    page: 'restaurant-billing-software',
    icon: 'utensils',
    challenge: 'Orders, tables and customers scattered across apps.',
    builds: ['Restaurant CRM', 'WhatsApp ordering bot', 'Customer follow-ups'],
    related: 'CRM · WhatsApp',
    work: 'Restaurant CRM + WhatsApp Bot',
    dark: false,
  },
  {
    n: '03',
    title: 'Healthcare',
    page: 'hospital-management-software',
    icon: 'health',
    challenge: 'Appointments and records still run on paper.',
    builds: ['Booking systems', 'Patient records', 'WhatsApp reminders'],
    related: 'Coming soon',
    work: '[Case study]',
    dark: false,
  },
  {
    n: '04',
    title: 'Real Estate & Interiors',
    page: 'real-estate-crm-software',
    icon: 'home',
    challenge: 'Premium brands need a premium online presence.',
    builds: ['Portfolio websites', 'Lead capture', 'CRM'],
    related: 'Luxury brand sites',
    work: 'SpaceOak · CNC Bespoke',
    dark: true,
  },
  {
    n: '05',
    title: 'Logistics & Distribution',
    page: 'inventory-management-software',
    icon: 'truck',
    challenge: 'Stock and orders are hard to track in real time.',
    builds: ['Inventory systems', 'Order management', 'Live dashboards'],
    related: 'Product distribution',
    work: 'KDL Balaji',
    dark: false,
  },
  {
    n: '06',
    title: 'Corporate & Consulting',
    icon: 'briefcase',
    challenge: 'Credibility starts with your digital presence.',
    builds: ['Corporate websites', 'Internal tools', 'Process automation'],
    related: 'Corporate platform',
    work: 'Kavi Consulting Inc',
    dark: false,
  },
]

function IndustryCard({ i }: { i: Industry }) {
  const d = i.dark
  return (
    <div className={`relative flex flex-col gap-[18px] overflow-hidden rounded-[28px] p-6 sm:p-8 ${d ? 'dk' : 'wc'}`}>
      <div className="flex items-center justify-between">
        <span
          className={`flex size-14 items-center justify-center rounded-2xl ${
            d ? 'border border-[rgba(156,194,255,.3)] bg-white/[.06]' : 'bg-ice'
          }`}
        >
          <Icon name={i.icon} size={28} color={d ? '#9CC2FF' : '#2F6BFF'} />
        </span>
        <span className={`mono ${d ? 'text-brand-4' : 'text-muted'}`}>{i.n}</span>
      </div>
      <div className="ant text-[32px] leading-[1.05] sm:text-4xl">{i.title}</div>
      <div>
        <div className={`mono text-[10px] ${d ? 'text-brand-4' : 'text-brand'}`}>The challenge</div>
        <p className={`mt-1.5 text-base leading-[1.5] ${d ? 'text-dim' : 'text-body'}`}>{i.challenge}</p>
      </div>
      <div>
        <div className={`mono mb-2 text-[10px] ${d ? 'text-brand-4' : 'text-brand'}`}>What we build</div>
        <Tags items={i.builds} dark={d} />
      </div>
      <div
        className={`mt-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 ${d ? 'bg-white/[.06]' : 'bg-mist'}`}
      >
        <div>
          <div className={`mono text-[9px] ${d ? 'text-brand-4' : 'text-muted'}`}>Related work · {i.related}</div>
          <div className="ant mt-1 text-xl">{i.work}</div>
        </div>
        <Link
          to={i.page ? `/industries/${i.page}` : '/contact'}
          className={`text-sm font-semibold ${d ? 'text-white hover:text-brand-4' : 'text-ink'}`}
        >
          {i.page ? 'Explore solutions →' : 'Talk to an expert →'}
        </Link>
      </div>
    </div>
  )
}

export default function Industries() {
  return (
    <>
      <PageHero
        badge="Industries — who we serve"
        line1="Software built for"
        line2="how your industry works."
        intro="Every industry runs differently. We learn yours first, then build what fits."
      >
        {['Jewellery', 'Restaurants', 'Healthcare', 'Real Estate', 'Logistics', 'Corporate'].map((c) => (
          <span key={c} className="mono chip-dark">
            {c}
          </span>
        ))}
      </PageHero>

      <LightBody>
        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="01 — Our approach" line1="We start with your business," line2="not with code." />
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            <div className="dk rounded-[26px] p-[30px]">
              <div className="ant text-[56px] leading-none text-brand-4">01</div>
              <div className="ant mt-3.5 text-[30px]">We learn your workflow</div>
              <p className="mt-2 text-[15px] leading-[1.55] text-dim">How work really moves in your business.</p>
            </div>
            {[
              { n: '02', t: 'We map the gaps', d: 'Where time, money and customers slip away.' },
              { n: '03', t: 'We build what fits', d: 'Software shaped around you, not a template.' },
            ].map((s) => (
              <div key={s.n} className="wc rounded-[26px] p-[30px]">
                <div className="ant text-[56px] leading-none text-brand">{s.n}</div>
                <div className="ant mt-3.5 text-[30px]">{s.t}</div>
                <p className="mt-2 text-[15px] leading-[1.55] text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="02 — Industries we transform" line1="Six industries." line2="Solutions that fit each one." />
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] gap-5">
            {INDUSTRIES.map((i) => (
              <IndustryCard key={i.n} i={i} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="mono mr-2 text-muted">All industry software</span>
            {INDUSTRY_LANDINGS.map((l) => (
              <Link key={l.slug} to={landingPath(l)} className="tag-light hover:text-brand">
                {l.label}
              </Link>
            ))}
          </div>
        </section>

        <CtaBand
          eyebrow="Your industry"
          line1="Don’t see your industry?"
          line2="We’ve probably solved it."
          text="Tell us how your business works. We’ll show you what software can do for it."
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
