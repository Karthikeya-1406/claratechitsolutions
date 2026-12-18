import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.webp'

const LINKS = [
  { to: '/solutions', label: 'Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Logo({ size = 40, img = 26, text = 22, glow = true }) {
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
      <span className="ant text-white" style={{ fontSize: text }}>
        CLARATECH
      </span>
    </span>
  )
}

/** Top navigation. The home page design omits the "Home" link. */
export function Navbar({ showHome = true }: { showHome?: boolean }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const items = showHome ? [{ to: '/', label: 'Home' }, ...LINKS] : LINKS

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="relative z-[5] px-5 pt-[22px] sm:px-8">
      <nav className="mx-auto flex max-w-[1220px] items-center justify-between gap-4" aria-label="Main">
        <Link to="/" aria-label="Claratech home">
          <Logo />
        </Link>

        <div className="hidden gap-[30px] text-[15px] font-medium lg:flex">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'border-b-2 border-brand pb-1 text-white hover:text-white'
                  : 'text-haze transition-colors hover:text-white'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <Link to="/contact" className="pill hidden bg-white px-[22px] py-[13px] text-ink lg:inline-flex">
          Book Free Consultation <span>→</span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="flex size-11 items-center justify-center rounded-full border border-[rgba(156,194,255,.35)] bg-white/5 text-white lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-4 flex max-w-[1220px] flex-col gap-1 rounded-3xl border border-[rgba(156,194,255,.25)] bg-[rgba(7,11,22,.94)] p-4 backdrop-blur lg:hidden">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-base font-medium ${isActive ? 'bg-white/10 text-white hover:text-white' : 'text-haze hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="pill mt-2 justify-center bg-white px-[22px] py-[14px] text-ink">
            Book Free Consultation <span>→</span>
          </Link>
        </div>
      )}
    </header>
  )
}
