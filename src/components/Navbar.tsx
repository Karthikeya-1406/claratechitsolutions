import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.webp'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Logo({ size = 40, img = 26, text = 22, glow = true, dark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="flex items-center justify-center rounded-full bg-white"
        style={{
          width: size,
          height: size,
          boxShadow: glow ? '0 0 24px rgba(47,107,255,.5)' : undefined,
        }}
      >
        <img src={logo} alt="Claratech logo" className="object-contain" style={{ width: img, height: img }} />
      </span>
      <span className={`ant transition-colors duration-300 ${dark ? 'text-ink' : 'text-white'}`} style={{ fontSize: text }}>
        CLARATECH
      </span>
    </span>
  )
}

/** Top navigation. Fixed rather than sticky: the overflow-hidden page wrapper and heroes would stop sticky working. */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Holds the header's place in the page, since a fixed header takes up no space */}
      <div aria-hidden="true" className="h-[66px] shrink-0 lg:h-[71px]" />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b px-5 transition-[padding,background-color,border-color] duration-300 sm:px-8 ${
          scrolled ? 'border-ink/10 bg-white/80 py-3 backdrop-blur-md' : 'border-transparent pt-[22px]'
        }`}
      >
        <nav className="mx-auto flex max-w-[1220px] items-center justify-between gap-4" aria-label="Main">
          <Link to="/" aria-label="Claratech home">
            <Logo dark={scrolled} />
          </Link>

          <div className="hidden gap-[30px] text-[15px] font-medium lg:flex">
            {LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? `border-b-2 border-brand pb-1 ${scrolled ? 'text-ink hover:text-ink' : 'text-white hover:text-white'}`
                    : `transition-colors ${scrolled ? 'text-body hover:text-brand' : 'text-haze hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link to="/contact" className={`pill hidden px-[22px] py-[13px] transition-colors duration-300 lg:inline-flex ${
              scrolled ? 'bg-ink text-white hover:text-white' : 'bg-white text-ink'
            }`}>
            Book Free Consultation <span>→</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`flex size-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
              scrolled ? 'border-ink/15 bg-ink/5 text-ink' : 'border-[rgba(156,194,255,.35)] bg-white/5 text-white'
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>

        {open && (
          <div className={`mx-auto mt-4 flex max-h-[calc(100dvh_-_100px)] max-w-[1220px] flex-col gap-1 overflow-y-auto rounded-3xl border p-4 backdrop-blur lg:hidden ${
              scrolled ? 'border-ink/10 bg-white/95' : 'border-[rgba(156,194,255,.25)] bg-[rgba(7,11,22,.94)]'
            }`}>
            {LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base font-medium ${
                    scrolled
                      ? isActive ? 'bg-ink/5 text-ink hover:text-ink' : 'text-body hover:text-brand'
                      : isActive ? 'bg-white/10 text-white hover:text-white' : 'text-haze hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className={`pill mt-2 justify-center px-[22px] py-[14px] ${scrolled ? 'bg-ink text-white hover:text-white' : 'bg-white text-ink'}`}>
              Book Free Consultation <span>→</span>
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
