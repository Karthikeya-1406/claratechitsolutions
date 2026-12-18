import { Link, useParams } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { Icon } from '../components/Icon'
import { Faq } from '../components/Faq'
import { Step } from '../components/Step'
import { findLanding, landingBySlug, landingPath, type Landing as LandingData } from '../data/landing'
import NotFound from './NotFound'
import { ArticleCard } from './Insights'
import { articlesFor } from '../data/articles'

/** Search-focused page for one service or industry: /solutions/:slug and /industries/:slug. */
export default function Landing({ kind }: { kind: LandingData['kind'] }) {
  const { slug = '' } = useParams()
  const l = findLanding(kind, slug)
  if (!l) return <NotFound />

  const parent = kind === 'solutions' ? { label: 'Solutions', to: '/solutions' } : { label: 'Industries', to: '/industries' }
  const guides = articlesFor(l.slug)
  const related = l.related.map(landingBySlug).filter((r): r is LandingData => Boolean(r))

  return (
    <>
      <PageHero badge={l.badge} line1={l.line1} line2={l.line2} intro={l.intro}>
        {l.keywords.map((k) => (
          <span key={k} className="mono chip-dark">
            {k}
          </span>
        ))}
      </PageHero>

      <LightBody>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="wrap -mt-[calc(60*var(--u))] pb-8">
          <ol className="mono flex flex-wrap items-center gap-2 text-muted">
            <li>
              <Link to="/" className="text-muted hover:text-brand">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={parent.to} className="text-muted hover:text-brand">{parent.label}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">{l.label}</li>
          </ol>
        </nav>

        {/* 01 What we build */}
        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="01 — What we build" line1={`${l.label}:`} line2="everything in one system." />
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            {l.features.map((f, i) => {
              const dark = i === 0
              return (
                <div key={f.t} className={`rounded-[26px] p-[26px] ${dark ? 'dk' : 'wc'}`}>
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl ${
                      dark ? 'border border-[rgba(156,194,255,.3)] bg-white/[.06]' : 'bg-ice'
                    }`}
                  >
                    <Icon name={i === 0 ? l.icon : 'star'} size={24} color={dark ? '#9CC2FF' : '#2F6BFF'} />
                  </span>
                  <h3 className="ant mt-5 text-[28px] leading-[1.1]">{f.t}</h3>
                  <p className={`mt-2 text-[15px] leading-[1.55] ${dark ? 'text-dim' : 'text-body'}`}>{f.d}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 02 Who it's for + outcomes */}
        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="02 — Who it’s for" line1="Built for teams" line2="like yours." />
          <div className="mt-8">
            <Tags items={l.audience} />
          </div>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {l.outcomes.map((o, i) => (
              <div
                key={o.t}
                className={`rounded-[26px] p-[30px] ${
                  i === 1 ? 'grad-royal shadow-[0_14px_34px_rgba(47,107,255,.35)]' : i === 0 ? 'dk' : 'wc'
                }`}
              >
                <div className={`mono ${i === 2 ? 'text-brand' : 'text-brand-4'}`}>Outcome 0{i + 1}</div>
                <h3 className="ant mt-3 text-[32px] leading-[1.05]">{o.t}</h3>
                <p className={`mt-2 text-[15px] leading-[1.55] ${i === 0 ? 'text-dim' : i === 1 ? 'text-ice' : 'text-body'}`}>{o.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Process */}
        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="03 — How we work" line1="Four steps." line2="Zero surprises." />
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            <Step n="01" t="Discover" d="We learn your business, users and goals." variant="dark" />
            <Step n="02" t="Design" d="Premium UI/UX, prototyped before we code." />
            <Step n="03" t="Develop" d="Agile sprints, scalable code, constant QA." />
            <Step n="04" t="Deploy" d="Cloud launch, training and ongoing support." variant="royal" />
          </div>
        </section>

        {/* 04 FAQ */}
        <section className="mx-auto box-border max-w-[900px] px-5 pb-[calc(110*var(--u))] sm:px-8">
          <SectionTitle eyebrow="04 — FAQ" line1="Questions," line2="answered." className="mb-10" />
          <Faq items={l.faqs} />
        </section>

        {guides.length > 0 && (
          <section className="wrap pb-[calc(110*var(--u))]">
            <SectionTitle eyebrow="Guides & insights" line1="Before you" line2="decide, read this." />
            <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
              {guides.map((a) => (
                <ArticleCard key={a.slug} a={a} />
              ))}
            </div>
          </section>
        )}

        {/* 05 Related */}
        <section className="wrap pb-[calc(110*var(--u))]">
          <SectionTitle eyebrow="05 — Related solutions" line1="Often built" line2="together." />
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={landingPath(r)}
                className="wc block rounded-[26px] p-[30px] text-ink transition-transform hover:-translate-y-1 hover:text-ink"
              >
                <Icon name={r.icon} color="#2F6BFF" />
                <div className="ant mt-4 text-[28px] leading-[1.1]">{r.label}</div>
                <div className="mono mt-3.5 text-brand">Explore →</div>
              </Link>
            ))}
          </div>
        </section>

        <CtaBand
          eyebrow="Free consultation"
          line1={`Need ${l.label.toLowerCase()}?`}
          line2="Let’s plan it together."
          text="Tell us how you work today. We’ll show you what the right system looks like, with no obligation."
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
