import { Link } from 'react-router-dom'
import { Logo } from './Navbar'
import { Eyebrow } from './Section'
import { SocialLinks } from './SocialLinks'
import { useReveal } from '../lib/useReveal'
import { CONTACT } from '../data/contact'
import { INDUSTRY_LANDINGS, SERVICE_LANDINGS, landingPath } from '../data/landing'

/** Links to every service and industry page, shown in both footers. */
function FooterLinks() {
  const col = (title: string, items: typeof SERVICE_LANDINGS) => (
    <nav aria-label={title} className="flex flex-col gap-2.5 text-sm">
      <span className="mono mb-1.5 text-brand-4">{title}</span>
      {items.map((l) => (
        <Link key={l.slug} to={landingPath(l)} className="text-haze hover:text-white">
          {l.label}
        </Link>
      ))}
    </nav>
  )
  return (
    <div className="grid grid-cols-1 gap-9 text-left sm:grid-cols-2">
      {col('Software solutions', SERVICE_LANDINGS)}
      {col('Industry software', INDUSTRY_LANDINGS)}
    </div>
  )
}

/** Small, quiet "back to top" button in the footer's top right corner. */
function BackToTop() {
  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      className="absolute top-5 right-5 flex size-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(156,194,255,.3)] bg-white/5 text-haze transition-colors hover:border-[rgba(156,194,255,.6)] hover:bg-white/10 hover:text-white sm:top-7 sm:right-8"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  )
}

/** Centered footer used on the home page. */
export function HomeFooter() {
  const ref = useReveal<HTMLElement>('[data-reveal]')
  return (
    <footer ref={ref} className="bg-foot relative overflow-hidden rounded-t-[36px] px-5 pt-[calc(100*var(--u))] pb-9 text-center text-white sm:px-8">
      <div className="hz opacity-80" style={{ top: '62%' }} />
      <div className="relative">
        <Eyebrow dark>Software · AI · Automation</Eyebrow>
        {/* In front of the button, which comes out from behind the letters */}
        <div data-reveal="grow" className="ant gt relative z-[1] mt-4 text-[clamp(64px,min(14vw,24vh),210px)] leading-[1.05]">
          CLARATECH
        </div>
        {/* --rise: half the big text, the 30px gap and half the button */}
        <Link
          data-reveal="emerge"
          data-delay="450"
          to="/contact"
          className="pill mt-[30px] [--rise:calc(-57px_-_0.525*clamp(64px,min(14vw,24vh),210px))] bg-white px-7 py-4 text-ink"
        >
          Book Free Consultation <span>→</span>
        </Link>
        <div className="mx-auto mt-[calc(90*var(--u))] max-w-[1160px] border-t border-[rgba(156,194,255,.25)] pt-10">
          <FooterLinks />
        </div>
        <div className="mx-auto mt-10 flex max-w-[1160px] flex-wrap items-center justify-between gap-5 border-t border-[rgba(156,194,255,.25)] pt-[26px] text-left">
          <Logo size={34} img={22} text={20} glow={false} />
          <span className="text-sm text-dim">
            {CONTACT.address} · {CONTACT.phone} · {CONTACT.email}
          </span>
          <span className="mono text-[10px] text-faint">© 2026 Claratech IT Solutions PVT LTD</span>
        </div>
      </div>
      <BackToTop />
    </footer>
  )
}

/** Column footer used on every inner page. */
export function SiteFooter() {
  return (
    <footer className="bg-foot relative overflow-hidden rounded-t-[36px] px-5 pt-[calc(90*var(--u))] pb-9 text-white sm:px-8">
      <div className="hz opacity-80" style={{ top: '66%' }} />
      <div className="relative mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0 sm:col-span-2">
            <Logo size={38} img={24} text={24} glow={false} />
            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-dim">
              Custom software, AI and automation for ambitious businesses.
            </p>
            <Link to="/contact" className="pill mt-[22px] bg-white px-[22px] py-[14px] text-ink">
              Book Free Consultation <span>→</span>
            </Link>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <span className="mono mb-1.5 text-brand-4">Company</span>
            <Link to="/" className="text-haze hover:text-white">Home</Link>
            <Link to="/about" className="text-haze hover:text-white">About</Link>
            <Link to="/portfolio" className="text-haze hover:text-white">Portfolio</Link>
            <Link to="/insights" className="text-haze hover:text-white">Insights</Link>
            <Link to="/solutions" className="text-haze hover:text-white">Solutions</Link>
            <Link to="/industries" className="text-haze hover:text-white">Industries</Link>
            <Link to="/contact" className="text-haze hover:text-white">Contact</Link>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <span className="mono mb-1.5 text-brand-4">Contact</span>
            <span className="text-haze">{CONTACT.address}</span>
            <a href={CONTACT.phoneHref} className="text-haze hover:text-white">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="break-words text-haze hover:text-white">{CONTACT.email}</a>
            <SocialLinks className="mt-1 text-haze" />
          </div>
        </div>
        <div className="mt-10 border-t border-[rgba(156,194,255,.25)] pt-10">
          <FooterLinks />
        </div>
        <div className="ant gt mt-[calc(50*var(--u))] text-center text-[clamp(60px,min(13vw,22vh),190px)] leading-[1.05]">CLARATECH</div>
        <div className="mt-5 flex flex-wrap justify-between gap-4 border-t border-[rgba(156,194,255,.25)] pt-[22px]">
          <span className="mono text-[10px] text-faint">© 2026 Claratech IT Solutions PVT LTD</span>
          <span className="mono text-[10px] text-faint">Privacy Policy · Terms &amp; Conditions</span>
        </div>
      </div>
      <BackToTop />
    </footer>
  )
}
