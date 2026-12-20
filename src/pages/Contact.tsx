import { useState, type FormEvent } from 'react'
import { SiteFooter } from '../components/Footer'
import { LightBody, PageHero, SectionTitle } from '../components/Section'
import { Faq } from '../components/Faq'
import { Icon } from '../components/Icon'
import { SocialLinks } from '../components/SocialLinks'
import { Step } from '../components/Step'
import { CONTACT } from '../data/contact'
import { trackLead } from '../lib/analytics'
import { sendEnquiry } from '../lib/sendEnquiry'
import { useReveal } from '../lib/useReveal'
import { CONTACT_FAQS } from '../data/faqs'

const SERVICES = [
  'Software Development',
  'Enterprise — ERP / CRM',
  'AI & Data',
  'Automation & WhatsApp Bots',
  'Web & Ecommerce',
  'Not sure yet',
]

const field =
  'mt-2 block w-full box-border rounded-[14px] border border-line-2 bg-field px-4 py-3.5 font-sans text-[15px] normal-case tracking-normal text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15'
const label = 'mono block text-[10px] text-muted'

type FormState = { name: string; email: string; phone: string; service: string; details: string }
const EMPTY: FormState = { name: '', email: '', phone: '', service: '', details: '' }
type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [status, setStatus] = useState<Status>('idle')
  // Hidden field that only bots fill in
  const [trap, setTrap] = useState('')
  const reachRef = useReveal<HTMLElement>()
  // Starts at the second small card: on phones these sit above the form, and must not stay blank for long.
  const cardsRef = useReveal<HTMLDivElement>('[data-reveal="deal"]:nth-child(2)')
  const formRef = useReveal<HTMLFormElement>(undefined, 70)
  const nextRef = useReveal<HTMLElement>()
  const stepsRef = useReveal<HTMLDivElement>('[data-reveal]')
  const faqRef = useReveal<HTMLElement>()
  const answersRef = useReveal<HTMLDivElement>('[data-reveal]')

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    if (trap) {
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      await sendEnquiry(form)
      trackLead('form')
      setStatus('sent')
      setForm(EMPTY)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        badge="Contact — free consultation"
        line1="Let’s engineer"
        line2="the future together."
        intro="Have a project in mind or need expert guidance? Tell us a little — we’ll take it from there."
        horizonTop="80%"
      />

      <LightBody>
        <section ref={reachRef} id="reach" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <SectionTitle eyebrow="01 — Reach us" line1="Two ways to start." line2="Pick the one that suits you." />
          </div>
          <div ref={cardsRef} data-reveal-scope className="mt-12 flex flex-wrap items-start gap-6">
            {/* Contact cards */}
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
              <div data-reveal="deal" data-delay="500" className="dk flex items-start gap-4 rounded-3xl p-6">
                <span data-reveal="pop" data-delay="950" className="flex size-12 flex-none items-center justify-center rounded-[14px] border border-[rgba(156,194,255,.3)] bg-white/[.06]">
                  <Icon name="chat" size={24} color="#9CC2FF" />
                </span>
                <div className="min-w-0">
                  <div data-reveal="pop" data-delay="1010" className="mono text-[10px] text-brand-4">WhatsApp / Call</div>
                  <div data-reveal="pop" data-delay="1070" className="ant mt-1.5 text-[22px] break-words">{CONTACT.phone}</div>
                  <a data-reveal="pop" data-delay="1130" href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="mt-2.5 inline-block text-sm font-semibold text-white hover:text-brand-4">
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>
              <ContactCard delay={620} icon="mail" label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} cta="Send an email →" />
              <ContactCard
                delay={740}
                icon="pin"
                label="Headquarters"
                value={CONTACT.address}
                href={CONTACT.maps}
                cta="Get directions →"
                external
              />
              <div data-reveal="deal" data-delay="860" className="wc flex flex-wrap items-center justify-between gap-3 rounded-3xl px-6 py-[22px]">
                <span data-reveal="pop" data-delay="1310" className="mono text-[10px] text-muted">Follow us</span>
                <div data-reveal="pop" data-delay="1370" className="text-sm font-semibold">
                  <SocialLinks colored />
                </div>
              </div>
            </div>

            {/* Form */}
            <div data-deal-from data-reveal="fade" className="relative z-[5] min-w-0 flex-[1.6_1_520px]">
              <form ref={formRef} data-reveal-scope onSubmit={onSubmit} className="wc rounded-[30px] p-6 shadow-[0_30px_70px_rgba(47,107,255,.14)] sm:p-10">
                <div data-reveal="pop" data-delay="300" className="ant text-4xl leading-[1.05]">
                  Tell us about
                  <br />
                  <span className="gt">your project.</span>
                </div>
                <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-[18px]">
                  <label data-reveal="pop" data-delay="300" className={label}>
                    Name
                    <input required type="text" placeholder="Your name" value={form.name} onChange={set('name')} className={field} />
                  </label>
                  <label data-reveal="pop" data-delay="300" className={label}>
                    Work email
                    <input required type="email" placeholder="you@company.com" value={form.email} onChange={set('email')} className={field} />
                  </label>
                  <label data-reveal="pop" data-delay="300" className={label}>
                    Phone / WhatsApp
                    <input type="tel" placeholder="+91" value={form.phone} onChange={set('phone')} className={field} />
                  </label>
                  <label data-reveal="pop" data-delay="300" className={label}>
                    Service needed
                    <select value={form.service} onChange={set('service')} className={field}>
                      <option value="">Choose a service</option>
                      {SERVICES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <label data-reveal="pop" data-delay="300" className={`col-span-full ${label}`}>
                    Project details
                    <textarea
                      rows={6}
                      placeholder="What do you want to build? What problem should it solve?"
                      value={form.details}
                      onChange={set('details')}
                      className={field}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  className="absolute left-[-9999px] size-px opacity-0"
                />
                <button
                  data-reveal="wipe-right"
                  data-delay="300"
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-grad mt-6 inline-flex cursor-pointer disabled:cursor-wait disabled:opacity-70 items-center gap-2.5 rounded-full border-0 px-7 py-4 font-sans text-base font-semibold shadow-[0_12px_28px_rgba(47,107,255,.4)] transition hover:brightness-110"
                >
                  {status === 'sending' ? 'Sending…' : 'Submit Enquiry →'}
                </button>
                {status === 'error' ? (
                  <p key="error" role="alert" className="mt-3.5 text-sm font-semibold text-[#d93636]">
                    Sorry, your message didn’t go through. Please try again, or email us at{' '}
                    <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a> or{' '}
                    <a href={CONTACT.whatsappEnquiry} target="_blank" rel="noreferrer" className="underline">message us on WhatsApp</a>.
                  </p>
                ) : status === 'sent' ? (
                  // Separate keys: the message must be a new element, so it can't inherit the note's "not revealed yet" state.
                  <p key="sent" role="status" className="mt-3.5 text-sm font-semibold text-brand">
                    Thanks — your enquiry is in. We’ll get back to you within 24 hours.
                  </p>
                ) : (
                  <p key="note" data-reveal="pop" data-delay="300" className="mt-3.5 text-[13px] text-muted">Free · No obligation · We reply within 24 hours. Your details stay private.</p>
                )}
              </form>
            </div>
          </div>
          <div data-reveal="fade" data-delay="200" className="wc mt-6 h-[320px] overflow-hidden rounded-[30px] sm:h-[450px]">
            <iframe
              src={CONTACT.mapEmbed}
              title="Claratech IT Solutions on Google Maps"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block size-full border-0"
            />
          </div>
        </section>

        <section ref={nextRef} className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="02 — What happens next" line1="Three simple steps." line2="No pressure." />
          </div>
          <div ref={stepsRef} data-reveal-scope className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            <Step n="01" t="We review" d="Your requirement, within 24 hours." variant="dark" reveal="pop" delay={300} />
            <Step n="02" t="Free call" d="A 1-to-1 consultation on your goals." reveal="deal" delay={800} />
            <Step n="03" t="Proposal" d="Clear scope, timeline and quote." variant="royal" reveal="deal" delay={930} />
          </div>
        </section>

        <section ref={faqRef} className="mx-auto box-border max-w-[900px] px-5 pb-[calc(120*var(--u))] sm:px-8">
          <div data-reveal="pop">
            <SectionTitle eyebrow="03 — Before you write" line1="Quick answers." line2="Common questions." />
          </div>
          <div ref={answersRef} data-reveal-scope className="mt-9">
            <Faq items={CONTACT_FAQS} revealAfter={300} />
          </div>
        </section>
      </LightBody>
      <SiteFooter />
    </>
  )
}

function ContactCard({
  icon,
  label: l,
  value,
  href,
  cta,
  external,
  delay,
}: {
  icon: 'mail' | 'pin'
  label: string
  value: string
  href: string
  cta: string
  external?: boolean
  /** When the card slides out (ms); its contents pop in once it has arrived. */
  delay: number
}) {
  return (
    <div data-reveal="deal" data-delay={delay} className="wc flex items-start gap-4 rounded-3xl p-6">
      <span data-reveal="pop" data-delay={delay + 450} className="flex size-12 flex-none items-center justify-center rounded-[14px] bg-ice">
        <Icon name={icon} size={24} color="#2F6BFF" />
      </span>
      <div className="min-w-0">
        <div data-reveal="pop" data-delay={delay + 510} className="mono text-[10px] text-muted">{l}</div>
        <div data-reveal="pop" data-delay={delay + 570} className="ant mt-1.5 text-[22px] break-words">{value}</div>
        <a
          data-reveal="pop"
          data-delay={delay + 630}
          href={href}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="mt-2.5 inline-block text-sm font-semibold text-ink"
        >
          {cta}
        </a>
      </div>
    </div>
  )
}
