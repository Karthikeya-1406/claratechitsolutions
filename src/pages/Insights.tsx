import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero } from '../components/Section'
import { ARTICLES, articlePath, formatDate, readingMinutes, type Article } from '../data/articles'
import { useReveal } from '../lib/useReveal'

/**
 * With `wait` (ms), the card fades in on scroll and its text then pops in line by line.
 * Without it (related articles on other pages) the card is simply there.
 */
export function ArticleCard({ a, dark = false, wait }: { a: Article; dark?: boolean; wait?: number }) {
  const ref = useReveal<HTMLAnchorElement>('[data-reveal]')
  const reveal = (kind: 'fade' | 'pop', delay: number) =>
    wait === undefined ? {} : { 'data-reveal': kind, 'data-delay': wait + delay }
  return (
    <Link
      ref={ref}
      data-reveal-scope
      {...reveal('fade', 0)}
      to={articlePath(a)}
      className={`group flex flex-col rounded-[26px] p-[30px] transition-transform hover:-translate-y-1 ${
        dark ? 'dk text-white hover:text-white' : 'wc text-ink hover:text-ink'
      }`}
    >
      <div {...reveal('pop', 450)} className={`mono ${dark ? 'text-brand-4' : 'text-brand'}`}>{a.category}</div>
      <h3 {...reveal('pop', 530)} className="ant mt-3 text-[28px] leading-[1.1]">{a.title}</h3>
      <p {...reveal('pop', 610)} className={`mt-3 text-[15px] leading-[1.55] ${dark ? 'text-dim' : 'text-body'}`}>
        {a.description}
      </p>
      <div {...reveal('pop', 690)} className={`mono mt-auto pt-6 text-[10px] ${dark ? 'text-faint' : 'text-muted'}`}>
        {formatDate(a.updated ?? a.published)} · {readingMinutes(a)} min read
      </div>
    </Link>
  )
}

/** /insights: guides and articles that feed the service and industry pages. */
export default function Insights() {
  const categories = [...new Set(ARTICLES.map((a) => a.category))]
  return (
    <>
      <PageHero
        badge="Insights — guides & articles"
        line1="Practical guides"
        line2="for smarter software decisions."
        intro="Honest, practical guides on ERP, industry software, automation, AI and SEO, written from real project experience."
      >
        {categories.map((c) => (
          <span key={c} className="mono chip-dark">
            {c}
          </span>
        ))}
      </PageHero>
      <LightBody>
        <section className="wrap pb-[calc(110*var(--u))]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
            {ARTICLES.map((a, i) => (
              <ArticleCard key={a.slug} a={a} dark={i === 0} wait={(i % 3) * 120} />
            ))}
          </div>
        </section>
        <CtaBand
          eyebrow="Have a question?"
          line1="Ask the people"
          line2="who build it."
          text="Free consultation. We’ll give you an honest answer, even if it’s not us."
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
