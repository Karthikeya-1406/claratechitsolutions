/**
 * Sends the Contact form to your inbox through EmailJS (emailjs.com).
 * The three IDs come from `.env` (see `.env.example`); the email itself is laid out
 * in the EmailJS template, which receives the fields below by name.
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export type Enquiry = { name: string; email: string; phone: string; service: string; details: string }

/** Resolves once EmailJS has accepted the message; throws if it can't be sent. */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error('EmailJS is not set up: add its IDs to .env')
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: {
        ...enquiry,
        phone: enquiry.phone || 'Not given',
        service: enquiry.service || 'Not chosen',
        // Lets you press "Reply" in your inbox to answer the visitor
        reply_to: enquiry.email,
        page: window.location.href,
      },
    }),
  })
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`)
}
