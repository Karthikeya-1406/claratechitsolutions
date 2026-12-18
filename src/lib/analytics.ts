/**
 * Free analytics: Google Analytics 4 + Microsoft Clarity.
 * Both stay off until their IDs are set in `.env` (see `.env.example`), and never run in `npm run dev`.
 *
 * GA4 page views on in-app navigation are tracked automatically by GA4's
 * "Enhanced measurement → page changes based on browser history events" (on by default).
 */
const GA_ID = import.meta.env.VITE_GA_ID as string | undefined
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID as string | undefined

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

function loadScript(src: string) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

export type LeadMethod = 'whatsapp' | 'phone' | 'email' | 'form'

/**
 * Records a lead action. In GA4 mark the event `generate_lead` as a key event
 * (Admin → Events) to see which pages and searches bring enquiries.
 */
export function trackLead(method: LeadMethod) {
  window.gtag?.('event', 'generate_lead', { method, page_path: location.pathname })
  window.clarity?.('event', `lead_${method}`)
}

let started = false

export function initAnalytics() {
  if (started || !import.meta.env.PROD || typeof window === 'undefined') return
  started = true

  if (GA_ID) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      // GA4 expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID)
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`)
  }

  if (CLARITY_ID) {
    const c = ((...args: unknown[]) => {
      ;(c.q = c.q || []).push(args)
    }) as NonNullable<Window['clarity']>
    window.clarity = c
    loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`)
  }

  if (!GA_ID && !CLARITY_ID) return

  // One listener catches every WhatsApp / phone / email link on the site.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a')
    const href = a?.getAttribute('href') ?? ''
    if (href.startsWith('https://wa.me') || href.includes('whatsapp.com')) trackLead('whatsapp')
    else if (href.startsWith('tel:')) trackLead('phone')
    else if (href.startsWith('mailto:')) trackLead('email')
  })
}
