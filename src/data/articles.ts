/**
 * Insights / blog articles.
 *
 * Body format (kept deliberately small):
 *   ## Heading          ### Sub-heading
 *   - bullet            1. numbered item
 *   **bold**            [link text](/solutions/erp-software-development)
 *   Blank line = new paragraph.
 *
 * To publish a new article: add an entry at the top of ARTICLES. The page, sitemap,
 * RSS feed, structured data and internal links are generated automatically.
 * Have someone with real project experience review every article before it goes live.
 */
export type Article = {
  slug: string
  /** <title> and H1. Lead with the phrase people search. */
  title: string
  /** Meta description, about 140–160 characters. */
  description: string
  category: string
  /** ISO dates (YYYY-MM-DD). Update `updated` whenever you improve an article. */
  published: string
  updated?: string
  /** Landing page slugs this article supports (see data/landing.ts). */
  related: string[]
  body: string
}

export const ARTICLES: Article[] = [
  {
    slug: 'how-to-choose-hospital-management-software',
    title: 'How to Choose Hospital Management Software: A Practical Checklist',
    description:
      'A practical checklist for choosing hospital management software (HMS): OPD/IPD, billing and insurance, EMR, pharmacy, lab, security, and custom versus ready-made.',
    category: 'Healthcare',
    published: '2026-12-09',
    related: ['hospital-management-software', 'business-process-automation'],
    body: `
Choosing hospital management software (HMS) is one of the biggest technology decisions a hospital or clinic makes. The right system shortens queues, stops billing leakage and gives doctors complete patient history in seconds. The wrong one becomes software your staff work around instead of with.

This checklist covers what to evaluate before you sign.

## 1. Start with your workflows, not a feature list

Every HMS brochure lists the same modules. What matters is whether the software matches how **your** hospital runs. Before you look at any product, write down:

- How patients arrive: walk-in, phone, online booking or referrals
- How OPD tokens and doctor schedules work today
- How admissions, bed allocation and discharge happen
- Who raises bills, and how insurance and TPA claims are handled
- Which reports management actually reads every week

Take this document to every demo and ask the vendor to show **your** flow, not their standard demo.

## 2. Core modules to check

1. **Appointments & OPD**: online booking, token queues and doctor-wise schedules
2. **IPD & bed management**: admissions, transfers, ward occupancy and discharge summaries
3. **Electronic medical records (EMR)**: history, prescriptions, vitals and attached reports
4. **Hospital billing**: OPD and IPD bills, packages, discounts, refunds and GST-ready invoices
5. **Insurance & TPA**: pre-authorisation, claim tracking and settlement status
6. **Pharmacy**: stock, batch and expiry tracking, linked to prescriptions
7. **Laboratory & radiology**: test orders, sample tracking and digital reports
8. **Patient communication**: appointment reminders and report-ready alerts, ideally on WhatsApp

A small clinic may not need IPD or TPA on day one. Choose software that lets you add modules later rather than paying for everything upfront.

## 3. Billing accuracy is where the money is

Missed charges are one of the most common sources of revenue loss in hospitals. Check that:

- Every service, consumable and investigation is linked to the bill automatically
- Package billing handles exclusions and over-package charges correctly
- Discounts need approval and leave an audit trail
- The day-end cash and collection report matches what was actually received

## 4. Security and patient privacy

Patient data is sensitive. At a minimum, look for role-based access (a receptionist should not see full medical records), encrypted connections, audit logs of who viewed or changed a record, and automatic daily backups stored off-site.

## 5. Ready-made or custom hospital software?

**Ready-made HMS** works well when your processes are standard and you want to go live quickly. **Custom hospital software** makes sense when you run several departments with their own workflows, need integrations with existing lab machines or accounting software, or are tired of paying per-user licence fees for features you never use.

A middle path also exists: a proven core with custom modules built around it. We explain the options on our [hospital management software](/industries/hospital-management-software) page.

## 6. Questions to ask every vendor

- Can you show our exact OPD-to-billing flow during the demo?
- How is data migrated from our current system or Excel sheets?
- What happens when the internet goes down at the front desk?
- Who owns the data, and can we export all of it at any time?
- What does support look like after go-live, and how fast do you respond?

## The bottom line

The best hospital management software is the one your front desk, doctors and billing team find easy, and that fits how your hospital actually works. Map your workflows first, test vendors against them, and insist on accurate billing and strong data security.

If you would like a second opinion on your requirements, [book a free consultation](/contact) and we will review them with you, even if a ready-made product turns out to be the better fit.
`,
  },
  {
    slug: 'restaurant-billing-software-features',
    title: 'Restaurant Billing Software: 10 Features That Actually Matter',
    description:
      'The restaurant billing and POS features that matter in daily service: fast billing, KOT, tables, online orders, inventory, CRM, WhatsApp ordering and multi-outlet reports.',
    category: 'Restaurants',
    published: '2026-12-09',
    related: ['restaurant-billing-software', 'crm-software-development'],
    body: `
Every restaurant POS claims to do everything. During a busy Friday dinner service, only a handful of features decide whether your billing counter flows or jams. These are the ten that matter most.

## 1. Billing fast enough for peak hours

Speed is the first test. A cashier should be able to find items by short codes or favourites, split bills, apply discounts and print a GST invoice in seconds. Ask for a live trial during a real rush, not a quiet demo.

## 2. KOT and kitchen display

Orders should reach the kitchen the moment they are taken, as a printed KOT or on a kitchen display screen, with clear modifiers ("less spicy", "no onion"). Lost or unclear KOTs are a major cause of delays and remakes.

## 3. Table, takeaway and delivery in one view

Dine-in tables, takeaway and delivery orders should all be visible on one screen, so nothing is forgotten when the restaurant is full.

## 4. Online order integration

If you take orders from aggregators, check whether they can flow into the same POS instead of separate tablets that staff re-enter by hand.

## 5. Direct ordering on WhatsApp

Regular customers often prefer to order directly. A **WhatsApp ordering bot** lets them browse your menu, order and pay without an aggregator, so you keep the margin on repeat customers. Read more about [WhatsApp automation for business](/insights/whatsapp-automation-for-business).

## 6. Inventory with recipe-level tracking

Good restaurant software deducts raw materials automatically based on recipes. This shows your real food cost and exposes wastage and pilferage early.

## 7. Customer CRM and loyalty

Capturing a phone number at billing lets you send birthday offers, loyalty rewards and "we miss you" messages automatically, one of the cheapest ways to increase repeat visits.

## 8. Offline mode

The internet will go down during service at some point. Billing should keep working offline and sync when the connection returns.

## 9. Multi-outlet control

For chains and cloud kitchens, central control of menus, prices and stock, with outlet-wise reports, saves hours every week.

## 10. Reports you actually read

Look for a simple daily summary: sales by item and category, payment modes, discounts given, voids and cancellations. Cancellations and voids in particular deserve daily attention.

## Ready-made POS or custom restaurant software?

Ready-made POS systems suit most single outlets. Custom restaurant software is worth considering when you run multiple outlets or brands, want your own WhatsApp ordering and CRM without per-feature charges, or have workflows that standard POS systems don't handle well.

See what we build on our [restaurant billing software](/industries/restaurant-billing-software) page, or [talk to us](/contact) about your outlets.
`,
  },
  {
    slug: 'school-management-software-guide',
    title: 'School Management Software: What Schools in India Should Look For',
    description:
      'A buyer’s guide to school management software (school ERP) in India: admissions, online fee collection, attendance, exams, transport, a parent app and data security.',
    category: 'Education',
    published: '2026-12-09',
    related: ['school-management-software', 'mobile-app-development'],
    body: `
School management software, often called a school ERP, brings admissions, fees, attendance, exams and parent communication into one system. Done well, it saves the office hours every day and keeps parents informed. Done badly, teachers stop using it within a term.

Here is what schools in India should look for.

## Start with fee collection

For most schools, fees are the first priority. Check that the software supports:

- Online payment by UPI, cards and net banking, with instant receipts
- Instalments, concessions, sibling discounts and late fees
- Automatic due reminders by SMS, WhatsApp or app notification
- Clear day-wise and class-wise collection reports for the accounts team

## Attendance that teachers will actually mark

If marking attendance takes more than a minute per class, it won't happen consistently. Look for one-tap attendance on a phone and instant absence alerts to parents.

## Exams, marks and report cards

The system should support your board's grading pattern (CBSE, ICSE or state board), allow teachers to enter marks easily, and generate printable report cards without manual formatting.

## A parent app parents will open

Parents want a single place for attendance, homework, circulars, fee dues and results. A simple app or WhatsApp updates usually work better than a complex portal.

## Admissions and enquiries

Online admission forms, enquiry tracking and document collection reduce paperwork during admission season, and help you follow up with every interested parent.

## Transport and safety

If you run buses, route management and pickup or drop notifications add real value for parents.

## Multi-branch support

Schools with several campuses, or coaching chains, need central control with branch-wise reports.

## Data privacy

Student data needs careful handling: role-based access, secure hosting, regular backups and clear data ownership in your contract.

## Ready-made school ERP or custom software?

Ready-made school ERPs cover common needs and get you started quickly. A custom system makes sense when your fee structures, academic patterns or multi-branch setup don't fit standard products, or when you want your own branded parent app.

Explore our [school management software](/industries/school-management-software) page, or [book a free consultation](/contact) to discuss your school's requirements.
`,
  },
  {
    slug: 'custom-erp-vs-ready-made-erp',
    title: 'Custom ERP vs Ready-Made ERP: Which Is Right for Your Business?',
    description:
      'Custom ERP or ready-made ERP? An honest comparison of cost, time to launch, fit, licences, ownership and scalability, with signs that tell you which one fits.',
    category: 'ERP',
    published: '2026-12-09',
    related: ['erp-software-development', 'inventory-management-software', 'custom-software-development'],
    body: `
When a business outgrows Excel and disconnected tools, the next question is usually: should we buy a ready-made ERP or build a custom one? Neither is always right. Here is an honest comparison.

## What a ready-made ERP gives you

- **Faster start**: the core modules already exist
- **Lower upfront cost** for standard processes
- **Proven features** for common accounting, inventory and sales needs

The trade-offs: you adapt your processes to the software, customisation can be expensive, and per-user licence fees grow as your team grows.

## What a custom ERP gives you

- **Exact fit**: the system follows your workflow, approvals and reports
- **Ownership**: you own the code and the data, with no per-user licences
- **Integration**: it connects cleanly with the tools you already rely on, such as Tally, payment gateways, WhatsApp or e-commerce platforms

The trade-offs: higher upfront investment, a longer time before the first version is live, and you need a reliable development partner for support.

## Signs a ready-made ERP is the better fit

- Your processes are fairly standard for your industry
- You need to go live in a short time
- Your team is small and unlikely to grow quickly

## Signs a custom ERP is the better fit

- Your workflow is a competitive advantage you don't want to change
- You are paying for several tools that don't talk to each other
- Ready-made ERP customisation quotes are approaching the cost of building
- Licence costs keep rising as you add users or branches
- You need a specific mix of modules, such as production, distribution and field sales, in one system

## The hybrid approach

Many growing businesses take a middle path: keep accounting in a proven tool such as Tally, and build a custom system for operations (inventory, production, orders and dispatch) that syncs with it. This often gives the best balance of cost, speed and fit.

## How to decide

1. List your must-have workflows and reports
2. Get ready-made ERP demos and ask them to show **your** workflows
3. Get a custom ERP estimate for the same scope
4. Compare the total cost over three to five years, including licences, customisation and support, not just year one

We build [custom ERP software](/solutions/erp-software-development) and [inventory and distribution systems](/industries/inventory-management-software), and we will tell you honestly if a ready-made product suits you better. [Book a free consultation](/contact).
`,
  },
  {
    slug: 'whatsapp-automation-for-business',
    title: 'WhatsApp Automation for Business: What to Automate (and What Not To)',
    description:
      'What businesses can automate on WhatsApp (enquiries, orders, bookings, reminders and invoices), how the WhatsApp Business API works, and the mistakes to avoid.',
    category: 'Automation',
    published: '2026-12-09',
    related: ['business-process-automation', 'ai-development', 'crm-software-development'],
    body: `
For many businesses in India, WhatsApp is where customers already talk to them. Automating the repetitive parts of those conversations saves hours every day and means no enquiry goes unanswered at night.

## What you can automate on WhatsApp

- **Instant replies to new enquiries**: greet, share a catalogue or price list, and capture details
- **Orders and bookings**: menus, product selection, appointment slots and confirmations
- **Reminders**: appointments, payment dues, renewals and follow-ups
- **Order and service updates**: dispatched, out for delivery, report ready
- **Invoices and receipts**: generated and sent automatically after payment
- **FAQs**: timings, location, pricing and policies, answered 24/7, optionally by an [AI chatbot](/solutions/ai-development)

## How it works: the WhatsApp Business API

Automation at scale uses the official **WhatsApp Business Platform (API)**, not the regular WhatsApp Business app. Key points:

- Messages you start (reminders, offers) use **pre-approved templates**
- When a customer messages you first, you can reply freely within the customer service window
- Conversations are billed by Meta according to its current pricing
- Customers should opt in to receive messages from you

Setting it up the compliant way protects your number from being restricted.

## Connect it to your systems

WhatsApp automation becomes powerful when it is connected to your CRM, billing or booking system. A new enquiry can create a lead in your [CRM](/solutions/crm-software-development), an order can go straight to the kitchen or warehouse, and a payment can trigger an invoice, with no copy-pasting.

## What not to automate

- **Complaints and sensitive issues**: hand these to a human quickly
- **Bulk promotional blasts** to people who didn't opt in: they hurt your number's quality rating
- **Endless menu trees**: if customers need five taps to reach a human, simplify the flow

Always offer a clear way to "talk to a person".

## Where to start

Pick the single most repetitive conversation your team handles, often new enquiries or appointment reminders, and automate that first. Measure the time saved, then expand.

Learn more about our [business process and WhatsApp automation](/solutions/business-process-automation), or [chat with us on WhatsApp](/contact).
`,
  },
  {
    slug: 'website-seo-checklist-for-small-business',
    title: 'Website SEO Checklist for Small Businesses in India',
    description:
      'A practical SEO checklist for small business websites: technical basics, Google Business Profile, page structure, content, speed and tracking, using free tools.',
    category: 'SEO',
    published: '2026-12-09',
    related: ['seo-services', 'website-development'],
    body: `
You don't need a big budget to be found on Google. Most small business websites lose rankings on basics that can be fixed with free tools. Work through this checklist.

## 1. Technical foundations

- Your site loads over **HTTPS** and works on mobile
- Each page has a unique **title** (about 50–60 characters) and **meta description**
- There is an **XML sitemap**, submitted in Google Search Console and Bing Webmaster Tools
- **robots.txt** doesn't block important pages
- Pages are real HTML that search engines can read without running JavaScript
- Each page has a **canonical URL**, and duplicate versions (www and non-www, http and https) redirect to one

## 2. Google Business Profile (local SEO)

For "near me" and city searches, your Google Business Profile often matters more than your website.

- Claim and verify your profile (free)
- Choose accurate categories and list your services
- Use exactly the same business name, address and phone number everywhere online
- Add real photos and post updates regularly
- Ask every happy customer for a review, and reply to all reviews

## 3. One page per service

Don't put every service on one page. Create a dedicated page for each main service or product, with its own heading, details, FAQs and call to action. This is how you rank for specific searches such as "restaurant billing software" or "ERP for distributors".

## 4. Content that answers real questions

Write articles that answer what customers ask you every week: costs, comparisons, how-tos and checklists. Link each article to the related service page.

## 5. Speed (Core Web Vitals)

- Compress images and use modern formats such as WebP
- Avoid heavy sliders and unnecessary plugins
- Check your pages in **PageSpeed Insights** (free)

## 6. Structured data

Schema markup (Organization, LocalBusiness, Service, FAQ, Article) helps search engines understand your business. Test it with Google's **Rich Results Test** (free).

## 7. Track what matters

Set up **Google Search Console**, **Google Analytics 4** and **Microsoft Clarity**, all free. Track enquiries (form submits, WhatsApp and call clicks), not just visits.

## 8. Build trust off your website

List your business on relevant directories with consistent details, keep active social profiles, and publish case studies of real work.

Need help? See our [SEO services](/solutions/seo-services) and [website development](/solutions/website-development), or [book a free consultation](/contact).
`,
  },
]

export const articlePath = (a: Article) => `/insights/${a.slug}`
export const findArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug)
export const articlesFor = (landingSlug: string) => ARTICLES.filter((a) => a.related.includes(landingSlug))
export const readingMinutes = (a: Article) => Math.max(1, Math.round(a.body.split(/\s+/).length / 220))
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
/** "9 December 2026". Formatted by hand so the server and browser always produce identical text. */
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
