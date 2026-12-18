import { Link, useParams } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero } from '../components/Section'
import { Icon } from '../components/Icon'
import { Prose } from '../components/Prose'
import { ARTICLES, findArticle, formatDate, readingMinutes } from '../data/articles'
import { landingBySlug, landingPath } from '../data/landing'
import { ArticleCard } from './Insights'
import NotFound from './NotFound'

/** /insights/:slug */
export default function ArticlePage() {
  const { slug = '' } = useParams()
  const a = findArticle(slug)
  if (!a) return <NotFound />

  const services = a.related.map(landingBySlug).filter((l) => l !== undefined)
  const more = ARTICLES.filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.related.some((r) => a.related.includes(r))) - Number(x.related.some((r) => a.related.includes(r))))
    .slice(0, 3)
  const [first, ...rest] = a.title.split(': ')

  return (
    <>
      <PageHero
        badge={`Insights — ${a.category}`}
        line1={rest.length ? `${first}:` : a.title}
        line2={rest.join(': ')}
        intro={a.description}
        compact
      >
        <span className="mono chip-dark">
          {a.updated ? 'Updated' : 'Published'} {formatDate(a.updated ?? a.published)}
        </span>
        <span className="mono chip-dark">{readingMinutes(a)} min read</span>
      </PageHero>

      <LightBody>
        <nav aria-label="Breadcrumb" className="wrap -mt-[calc(60*var(--u))] pb-8">
          <ol className="mono flex flex-wrap items-center gap-2 text-muted">
            <li><Link to="/" className="text-muted hover:text-brand">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/insights" className="text-muted hover:text-brand">Insights</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">{a.category}</li>
          </ol>
        </nav>

        <div className="wrap grid gap-12 pb-[calc(110*var(--u))] lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0 max-w-[760px]">
            <Prose source={a.body} />
            <p className="mono mt-12 border-t border-line-2 pt-6 text-[10px] text-muted">
              Written by the Claratech team · Hyderabad
            </p>
          </article>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
            <div className="mono text-muted">Related solutions</div>
            {services.map((l) => (
              <Link key={l.slug} to={landingPath(l)} className="wc flex items-center gap-4 rounded-[22px] p-5 text-ink hover:text-brand">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ice">
                  <Icon name={l.icon} size={22} color="#2F6BFF" />
                </span>
                <span className="ant text-[22px] leading-[1.1]">{l.label}</span>
              </Link>
            ))}
            <Link to="/contact" className="pill btn-grad mt-2 justify-center px-[22px] py-[14px] hover:text-white">
              Book Free Consultation <span>→</span>
            </Link>
          </aside>
        </div>

        {more.length > 0 && (
          <section className="wrap pb-[calc(110*var(--u))]">
            <div className="mono text-muted">
              <span className="sl" />
              Keep reading
            </div>
            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
              {more.map((x) => (
                <ArticleCard key={x.slug} a={x} />
              ))}
            </div>
          </section>
        )}

        <CtaBand
          eyebrow="Free consultation"
          line1="Planning something"
          line2="like this?"
          text="Tell us how you work today. We’ll show you what the right system looks like, with no obligation."
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
