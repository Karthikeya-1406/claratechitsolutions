import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { LightBody, PageHero } from '../components/Section'
import { LANDINGS, landingPath } from '../data/landing'

/** Real 404 page (marked noindex) instead of silently showing the home page. */
export default function NotFound() {
  return (
    <>
      <PageHero
        badge="404 — page not found"
        line1="This page has"
        line2="moved or never existed."
        intro="Try one of these instead, or head back to the home page."
      />
      <LightBody>
        <section className="wrap pb-[calc(110*var(--u))]">
          <Link to="/" className="pill btn-grad px-[26px] py-4 hover:text-white">
            Back to home <span>→</span>
          </Link>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {LANDINGS.map((l) => (
              <Link key={l.slug} to={landingPath(l)} className="tag-light hover:text-brand">
                {l.label}
              </Link>
            ))}
          </div>
        </section>
      </LightBody>
      <SiteFooter />
    </>
  )
}
