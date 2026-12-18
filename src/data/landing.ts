import type { IconName } from '../components/Icon'
import type { FaqItem } from '../components/Faq'

/**
 * Search-focused landing pages. Each one targets a family of searches
 * (e.g. "hospital management software", "clinic billing software") with
 * its own URL, title, description, headline, content, FAQ and schema.
 *
 * Keep the copy honest: no client counts, prices or "#1" claims unless they
 * are true and can be shown. Google rewards pages that genuinely answer the search.
 */
export type Landing = {
  kind: 'solutions' | 'industries'
  slug: string
  /** Short name for menus, footers and breadcrumbs. */
  label: string
  icon: IconName
  /** <title>, about 50–60 characters, main search phrase first. */
  title: string
  /** Meta description, about 140–160 characters. */
  description: string
  /** Schema.org service type. */
  serviceType: string
  badge: string
  line1: string
  line2: string
  intro: string
  /** Related search phrases, shown as hero chips. */
  keywords: string[]
  features: { t: string; d: string }[]
  audience: string[]
  outcomes: { t: string; d: string }[]
  faqs: FaqItem[]
  related: string[]
}

export const LANDINGS: Landing[] = [
  /* ───────────────────────────── SERVICES ───────────────────────────── */
  {
    kind: 'solutions',
    slug: 'custom-software-development',
    label: 'Custom Software Development',
    icon: 'code',
    title: 'Custom Software Development Company in Hyderabad',
    description:
      'Custom software development in Hyderabad for startups and growing businesses: web apps, SaaS platforms and internal tools built around how you work. Free consultation.',
    serviceType: 'Custom software development',
    badge: 'Custom software development',
    line1: 'Custom software',
    line2: 'built around your business.',
    intro:
      'Off-the-shelf tools make you change how you work. We design and build custom software (web apps, SaaS platforms, portals and internal tools) that fits your process from day one.',
    keywords: ['Custom software company', 'Web application development', 'SaaS development', 'Software development services', 'Bespoke software'],
    features: [
      { t: 'Web applications', d: 'Fast, secure browser-based apps for customers, partners and teams.' },
      { t: 'SaaS platforms', d: 'Multi-tenant products with subscriptions, roles and admin panels.' },
      { t: 'Internal tools & portals', d: 'Dashboards, approval flows and back-office systems that replace spreadsheets.' },
      { t: 'API & integrations', d: 'Connect payments, WhatsApp, Tally, CRMs and the tools you already use.' },
      { t: 'Legacy modernisation', d: 'Move old desktop or PHP systems to a modern, cloud-ready stack.' },
      { t: 'Cloud deployment', d: 'Hosting, backups, monitoring and scaling handled end to end.' },
    ],
    audience: ['Startups building an MVP', 'SMEs outgrowing Excel', 'Enterprises with unique workflows', 'Founders replacing several SaaS tools'],
    outcomes: [
      { t: 'Fits your process', d: 'Software that follows your workflow instead of forcing a new one.' },
      { t: 'You own it', d: 'Your code, your data and no per-user licence fees forever.' },
      { t: 'Grows with you', d: 'Add modules as the business grows, without starting over.' },
    ],
    faqs: [
      {
        q: 'How much does custom software development cost?',
        a: 'It depends on scope: the number of screens, user roles, integrations and how complex the logic is. After a free discovery call we send a fixed, itemised quote so you know the cost before any work starts.',
      },
      {
        q: 'How long does it take to build custom software?',
        a: 'A focused first version (MVP) usually takes a few weeks to a few months. We ship in short sprints, so you see working software early and can change priorities as you go.',
      },
      {
        q: 'Is custom software better than ready-made software?',
        a: 'Ready-made software is quicker to start with when your process is standard. Custom software is the better choice when your workflow is your advantage, when you are paying for several tools that don’t connect, or when per-user licences keep growing. We will tell you honestly which fits you.',
      },
      {
        q: 'Do you provide support after launch?',
        a: 'Yes. We offer maintenance, monitoring, bug fixes and ongoing feature development after go-live.',
      },
    ],
    related: ['erp-software-development', 'mobile-app-development', 'business-process-automation'],
  },
  {
    kind: 'solutions',
    slug: 'mobile-app-development',
    label: 'Mobile App Development',
    icon: 'phone',
    title: 'Mobile App Development Company in Hyderabad — Android & iOS',
    description:
      'Android, iOS and cross-platform mobile app development in Hyderabad. Customer apps, delivery and booking apps and field-team apps, designed, built and published for you.',
    serviceType: 'Mobile application development',
    badge: 'Mobile app development',
    line1: 'Mobile apps',
    line2: 'your customers keep using.',
    intro:
      'From customer-facing apps to field-team tools, we design, build and publish Android and iOS apps with clean UX, fast performance and a backend that scales.',
    keywords: ['Android app development', 'iOS app development', 'Flutter / React Native apps', 'App developers in Hyderabad', 'Cross-platform apps'],
    features: [
      { t: 'Android & iOS apps', d: 'Native-quality apps published on the Play Store and App Store.' },
      { t: 'Cross-platform builds', d: 'One codebase for both platforms to cut cost and time to market.' },
      { t: 'Booking & ordering apps', d: 'Appointments, food ordering, delivery tracking and payments.' },
      { t: 'Field & staff apps', d: 'Attendance, site visits, sales orders and offline-first data capture.' },
      { t: 'Admin dashboards', d: 'A web panel to manage users, orders, content and reports.' },
      { t: 'Push & WhatsApp alerts', d: 'Keep users engaged with timely notifications and reminders.' },
    ],
    audience: ['Consumer brands', 'Restaurants & delivery businesses', 'Clinics & service providers', 'Companies with field teams'],
    outcomes: [
      { t: 'Launch faster', d: 'Cross-platform development ships both apps together.' },
      { t: 'Built to convert', d: 'UX designed around the actions that matter to your business.' },
      { t: 'Store-ready', d: 'We handle store listings, reviews and release updates.' },
    ],
    faqs: [
      {
        q: 'Should I build a native or a cross-platform app?',
        a: 'For most business apps, cross-platform (Flutter or React Native) gives near-native performance at a lower cost. Native makes sense for heavy graphics, deep hardware access or very specific platform features. We recommend after understanding your app.',
      },
      {
        q: 'How much does it cost to build a mobile app in India?',
        a: 'Cost depends on the number of screens, the backend, integrations such as payments or maps, and whether you need an admin panel. We share a detailed quote after a free consultation.',
      },
      {
        q: 'Will you publish the app on the Play Store and App Store?',
        a: 'Yes. We prepare the store listings, handle review submissions and manage release updates.',
      },
      {
        q: 'Can the app work offline?',
        a: 'Yes. Field and staff apps can store data offline and sync automatically when the connection returns.',
      },
    ],
    related: ['custom-software-development', 'restaurant-billing-software', 'ai-development'],
  },
  {
    kind: 'solutions',
    slug: 'erp-software-development',
    label: 'ERP Software',
    icon: 'database',
    title: 'Custom ERP Software Development for Growing Businesses',
    description:
      'Custom ERP software for manufacturing, distribution, retail and services: inventory, purchase, sales, accounts, HR and reports in one system. Built in Hyderabad for India and abroad.',
    serviceType: 'ERP software development',
    badge: 'ERP software',
    line1: 'ERP software',
    line2: 'that runs your whole operation.',
    intro:
      'Stop juggling Excel sheets, Tally exports and WhatsApp groups. We build ERP systems that bring inventory, purchase, sales, accounts, HR and reporting into one place, shaped around your business.',
    keywords: ['ERP for small business', 'ERP for manufacturing', 'Cloud ERP software', 'ERP development company', 'Business management software'],
    features: [
      { t: 'Inventory & warehouse', d: 'Multi-location stock, batches, barcodes and low-stock alerts.' },
      { t: 'Purchase & sales', d: 'Quotes, orders, invoices and GST-ready billing in one flow.' },
      { t: 'Accounts & Tally sync', d: 'Ledgers, receivables and payables, with integration into your existing accounting.' },
      { t: 'HR & payroll', d: 'Attendance, leave, salary processing and employee records.' },
      { t: 'Production planning', d: 'Bills of materials, work orders and production tracking.' },
      { t: 'Live dashboards', d: 'Real-time reports for owners, managers and accountants.' },
    ],
    audience: ['Manufacturers', 'Distributors & wholesalers', 'Retail chains', 'Service companies with many teams'],
    outcomes: [
      { t: 'One source of truth', d: 'Every department works from the same live data.' },
      { t: 'Less manual work', d: 'Automate entries, approvals and reports that used to take hours.' },
      { t: 'Decide faster', d: 'See stock, cash flow and sales at a glance, every day.' },
    ],
    faqs: [
      {
        q: 'Which is the best ERP software for a small business?',
        a: 'The best ERP is the one your team actually uses. Ready-made ERPs suit standard processes; a custom ERP suits businesses with unique workflows or several disconnected tools. We review how you work and recommend honestly, even when a ready-made tool is the better fit.',
      },
      {
        q: 'Custom ERP or ready-made ERP: which should I choose?',
        a: 'Ready-made ERP is quicker to start but often needs costly customisation and per-user licences. Custom ERP takes longer to build, but it fits your process exactly and you own it outright.',
      },
      {
        q: 'Can the ERP integrate with Tally and GST billing?',
        a: 'Yes. We can integrate with Tally, generate GST-compliant invoices and connect payment gateways, e-way bills and other tools you rely on.',
      },
      {
        q: 'Can we move our existing Excel data into the ERP?',
        a: 'Yes. We clean and migrate your existing data (items, customers, vendors and opening balances) so you can go live without starting from zero.',
      },
    ],
    related: ['inventory-management-software', 'crm-software-development', 'business-process-automation'],
  },
  {
    kind: 'solutions',
    slug: 'crm-software-development',
    label: 'CRM Software',
    icon: 'users',
    title: 'Custom CRM Software Development with WhatsApp Integration',
    description:
      'Custom CRM software that captures every lead, automates follow-ups on WhatsApp and email, and shows your sales pipeline live. For sales teams, real estate, clinics and services.',
    serviceType: 'CRM software development',
    badge: 'CRM software',
    line1: 'CRM software',
    line2: 'that never lets a lead slip.',
    intro:
      'Leads from your website, ads, calls and WhatsApp land in one CRM, follow-ups go out automatically and your team sees exactly what to do next.',
    keywords: ['Sales CRM', 'Lead management software', 'WhatsApp CRM', 'CRM for small business', 'Customer management software'],
    features: [
      { t: 'Lead capture', d: 'Website forms, Meta and Google ads, IndiaMART, calls and WhatsApp in one inbox.' },
      { t: 'Pipeline & follow-ups', d: 'Visual deal stages, reminders and task assignment.' },
      { t: 'WhatsApp & email automation', d: 'Instant replies, drip messages and reminders, sent automatically.' },
      { t: 'Quotes & invoices', d: 'Create and send quotations and invoices straight from a deal.' },
      { t: 'Team performance', d: 'Calls, conversions and response times per salesperson.' },
      { t: 'Mobile access', d: 'Your sales team updates leads from the field.' },
    ],
    audience: ['Sales-driven SMEs', 'Real estate developers', 'Clinics & coaching centres', 'B2B service companies'],
    outcomes: [
      { t: 'More conversions', d: 'Fast, consistent follow-up wins more deals.' },
      { t: 'Zero lost leads', d: 'Every enquiry is captured and assigned automatically.' },
      { t: 'Clear visibility', d: 'Know your pipeline value and forecast at any moment.' },
    ],
    faqs: [
      {
        q: 'What is the best CRM for a small business in India?',
        a: 'Look for a CRM that captures leads from where you actually get them (often WhatsApp, IndiaMART and ads), automates follow-ups, and that your team finds simple. If ready-made CRMs feel complicated or expensive per user, a custom CRM built around your sales process is often the better value.',
      },
      {
        q: 'Can the CRM send WhatsApp messages automatically?',
        a: 'Yes. Using the official WhatsApp Business API, the CRM can send instant replies, reminders and follow-ups based on rules you set.',
      },
      {
        q: 'Can you integrate our website and ad leads?',
        a: 'Yes. Website forms, Meta lead ads, Google Ads, IndiaMART and similar sources can flow straight into the CRM.',
      },
      {
        q: 'Do you migrate data from our current CRM or Excel?',
        a: 'Yes. We import your existing contacts, deals and history so nothing is lost.',
      },
    ],
    related: ['business-process-automation', 'real-estate-crm-software', 'erp-software-development'],
  },
  {
    kind: 'solutions',
    slug: 'ai-development',
    label: 'AI Solutions & Chatbots',
    icon: 'cpu',
    title: 'AI Development Company — AI Chatbots, Agents & Data Analytics',
    description:
      'AI solutions for business: AI chatbots, AI agents, document processing, predictive analytics and dashboards. Practical AI built on your data by an AI development company in Hyderabad.',
    serviceType: 'Artificial intelligence development',
    badge: 'AI solutions',
    line1: 'Practical AI',
    line2: 'that turns data into decisions.',
    intro:
      'We build AI that does real work: chatbots that answer customers, agents that handle routine tasks, and analytics that show where your business is heading.',
    keywords: ['AI chatbot development', 'AI agents for business', 'Machine learning solutions', 'Data analytics services', 'Generative AI development'],
    features: [
      { t: 'AI chatbots', d: 'Answer customer questions 24/7 on your website and WhatsApp, trained on your content.' },
      { t: 'AI agents & copilots', d: 'Assistants that draft, summarise, search and complete routine tasks.' },
      { t: 'Document AI', d: 'Extract data from invoices, forms and PDFs automatically.' },
      { t: 'Predictive analytics', d: 'Forecast demand and sales, and spot customers likely to leave.' },
      { t: 'Dashboards & BI', d: 'Live dashboards that bring all your data together.' },
      { t: 'Data engineering', d: 'Clean, connect and organise data so AI can use it.' },
    ],
    audience: ['Teams with data but no insight', 'Support teams handling high volumes', 'Operations-heavy businesses', 'Product companies adding AI features'],
    outcomes: [
      { t: 'Faster answers', d: 'Customers get instant replies at any hour.' },
      { t: 'Hours saved', d: 'Repetitive reading, typing and sorting is done by AI.' },
      { t: 'Better decisions', d: 'Forecasts and insights instead of guesswork.' },
    ],
    faqs: [
      {
        q: 'How can AI help a small or mid-sized business?',
        a: 'The quickest wins are usually an AI chatbot for customer queries, automatic data extraction from documents, and dashboards that predict sales or stock needs. We start with the use case that saves the most time or money.',
      },
      {
        q: 'Is our data safe when we use AI?',
        a: 'Yes. We design AI systems with access controls, keep your data in your own cloud where possible, and use providers that don’t train their models on your data.',
      },
      {
        q: 'Can the AI chatbot work on WhatsApp?',
        a: 'Yes. AI chatbots can run on your website, on WhatsApp through the official Business API, or both, and hand over to a human when needed.',
      },
      {
        q: 'Do we need a lot of data to start with AI?',
        a: 'Not always. Many AI chatbots and document tools work with your existing documents and FAQs. Forecasting and analytics need history, and we will assess what you have.',
      },
    ],
    related: ['business-process-automation', 'crm-software-development', 'custom-software-development'],
  },
  {
    kind: 'solutions',
    slug: 'business-process-automation',
    label: 'Business Automation',
    icon: 'layers',
    title: 'Business Process Automation & WhatsApp Automation Services',
    description:
      'Automate repetitive work: WhatsApp bots, automatic invoices, approvals, reminders and reports. Business process automation that saves your team hours every week.',
    serviceType: 'Business process automation',
    badge: 'Business automation',
    line1: 'Business automation',
    line2: 'that works while you sleep.',
    intro:
      'If your team copies data between apps, sends the same messages every day or chases approvals by phone, it can be automated. We build workflows and WhatsApp bots that run the repetitive work for you.',
    keywords: ['WhatsApp automation', 'WhatsApp chatbot', 'Workflow automation', 'Invoice automation', 'RPA services'],
    features: [
      { t: 'WhatsApp bots', d: 'Orders, bookings, FAQs and status updates handled automatically on WhatsApp.' },
      { t: 'Workflow automation', d: 'Approvals, task routing and escalations without phone calls.' },
      { t: 'Invoice & payment reminders', d: 'Invoices generated and sent, overdue payments followed up.' },
      { t: 'App integrations', d: 'Sheets, CRM, ERP, Tally, payment gateways and email, all connected.' },
      { t: 'Automatic reports', d: 'Daily and weekly summaries delivered to your inbox or WhatsApp.' },
      { t: 'Lead follow-ups', d: 'Every new enquiry gets an instant reply and a timed follow-up.' },
    ],
    audience: ['Businesses with high query volume', 'Finance & accounts teams', 'Operations managers', 'Owners who want time back'],
    outcomes: [
      { t: 'Hours saved weekly', d: 'Repetitive tasks run on their own.' },
      { t: 'Fewer errors', d: 'No more copy-paste mistakes between systems.' },
      { t: 'Instant responses', d: 'Customers get replies in seconds, day or night.' },
    ],
    faqs: [
      {
        q: 'What business processes can be automated?',
        a: 'Common ones are lead replies, order confirmations, invoice generation, payment reminders, approvals, data entry between apps and daily reports. If a task is repetitive and rule-based, it can usually be automated.',
      },
      {
        q: 'Is WhatsApp automation allowed by WhatsApp?',
        a: 'Yes, when it is done through the official WhatsApp Business API with approved message templates. We set it up the compliant way so your number stays safe.',
      },
      {
        q: 'Do we need to replace our existing software?',
        a: 'No. Automation usually connects the tools you already use, such as Google Sheets, Tally, your CRM or your website, instead of replacing them.',
      },
      {
        q: 'How quickly will we see results?',
        a: 'Simple automations such as WhatsApp auto-replies or invoice reminders can go live quickly, and you see the time savings straight away.',
      },
    ],
    related: ['ai-development', 'crm-software-development', 'erp-software-development'],
  },
  {
    kind: 'solutions',
    slug: 'website-development',
    label: 'Website & Ecommerce Development',
    icon: 'globe',
    title: 'Website & Ecommerce Development Company in Hyderabad',
    description:
      'Fast, SEO-ready business websites and custom ecommerce stores that bring leads and sales. Website design and development in Hyderabad for brands in India, USA, UK and UAE.',
    serviceType: 'Website and ecommerce development',
    badge: 'Website & ecommerce',
    line1: 'Websites that bring',
    line2: 'customers, not just visits.',
    intro:
      'Your website is your best salesperson. We design and build fast, SEO-ready business websites and custom ecommerce stores, built to rank, load quickly and convert visitors into customers.',
    keywords: ['Website development company', 'Ecommerce website development', 'Web design Hyderabad', 'Corporate website design', 'Shopify alternative'],
    features: [
      { t: 'Business websites', d: 'Premium corporate and brand sites that build trust.' },
      { t: 'Custom ecommerce', d: 'Catalogues, carts, payments, shipping and inventory, built your way.' },
      { t: 'SEO-ready build', d: 'Clean code, fast loading, schema markup and mobile-first design.' },
      { t: 'Lead capture', d: 'Forms, WhatsApp chat and CRM integration on every page.' },
      { t: 'CMS & blogs', d: 'Update content yourself without calling a developer.' },
      { t: 'Analytics', d: 'Track visitors, conversions and sales from day one.' },
    ],
    audience: ['Brands selling online', 'Luxury & jewellery brands', 'Corporate & consulting firms', 'Real estate & interiors'],
    outcomes: [
      { t: 'More enquiries', d: 'Pages designed around clear calls to action.' },
      { t: 'Found on Google', d: 'Technical SEO built in from the start.' },
      { t: 'Loads in a blink', d: 'Fast sites keep visitors and rank better.' },
    ],
    faqs: [
      {
        q: 'How much does a business website cost in Hyderabad?',
        a: 'It depends on the number of pages, design depth, features such as ecommerce or bookings, and integrations. We give a clear quote after understanding your goals.',
      },
      {
        q: 'Custom ecommerce or Shopify: which is better?',
        a: 'Shopify is quick to start for standard stores. A custom ecommerce store suits brands that need unique product configurators, B2B pricing, complex catalogues or no monthly app fees. We help you choose.',
      },
      {
        q: 'Will my website be SEO-friendly?',
        a: 'Yes. Every site we build has clean semantic code, fast loading, mobile-first design, meta tags, schema markup and a sitemap, so it is ready to rank.',
      },
      {
        q: 'Do you redesign existing websites?',
        a: 'Yes. We can redesign and rebuild your current website while keeping your search rankings through proper redirects.',
      },
    ],
    related: ['seo-services', 'jewellery-software', 'custom-software-development'],
  },
  {
    kind: 'solutions',
    slug: 'seo-services',
    label: 'SEO Services',
    icon: 'search',
    title: 'SEO Services in Hyderabad — Technical SEO, Local SEO & GEO',
    description:
      'SEO services that get your business found on Google and in AI search: technical SEO, local SEO and Google Business Profile, content and GEO for ChatGPT and Gemini.',
    serviceType: 'Search engine optimisation',
    badge: 'SEO services',
    line1: 'SEO that gets you',
    line2: 'found when it matters.',
    intro:
      'When customers search for what you sell, you should be there. We combine technical SEO, local SEO and content, plus GEO for AI search engines, to grow your organic leads.',
    keywords: ['SEO company in Hyderabad', 'Local SEO services', 'Technical SEO audit', 'Google Business Profile optimisation', 'GEO / AI search optimisation'],
    features: [
      { t: 'Technical SEO audit', d: 'Speed, indexing, structured data and Core Web Vitals fixed at the source.' },
      { t: 'Local SEO', d: 'Google Business Profile, local citations and map-pack visibility.' },
      { t: 'Keyword & content strategy', d: 'Pages and articles that answer what your customers search for.' },
      { t: 'On-page optimisation', d: 'Titles, headings, internal links and schema on every page.' },
      { t: 'GEO for AI search', d: 'Structured, quotable content that AI assistants can cite.' },
      { t: 'Reporting', d: 'Monthly rankings, traffic and lead reports in plain language.' },
    ],
    audience: ['Local service businesses', 'Ecommerce stores', 'B2B companies', 'Clinics, schools & restaurants'],
    outcomes: [
      { t: 'More organic leads', d: 'Traffic from people already searching for you.' },
      { t: 'Local visibility', d: 'Appear in the Google map pack near your customers.' },
      { t: 'Lasting results', d: 'Rankings that keep working without paying per click.' },
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Technical fixes and local SEO often show movement within weeks. Competitive keywords usually take a few months of consistent work. Anyone promising guaranteed #1 rankings is not being honest.',
      },
      {
        q: 'What is GEO (generative engine optimisation)?',
        a: 'GEO makes your content easy for AI assistants such as ChatGPT, Gemini and Perplexity to understand and cite, using clear answers, structured data and authoritative pages.',
      },
      {
        q: 'Do you offer local SEO for Hyderabad businesses?',
        a: 'Yes. We optimise your Google Business Profile, build local citations and create location pages so you show up in “near me” and city searches.',
      },
      {
        q: 'Which are the best SEO services for a small business?',
        a: 'Start with the foundations: a fast, technically sound website, an optimised Google Business Profile, and pages that match what customers search for. Those three usually bring the biggest return for a small business.',
      },
    ],
    related: ['website-development', 'ai-development', 'business-process-automation'],
  },

  /* ───────────────────────────── INDUSTRIES ───────────────────────────── */
  {
    kind: 'industries',
    slug: 'hospital-management-software',
    label: 'Hospital Management Software',
    icon: 'health',
    title: 'Hospital Management Software — HMS, Clinic & Billing Software',
    description:
      'Hospital management software for hospitals, clinics and diagnostic centres: OPD/IPD, appointments, patient records, pharmacy, lab and hospital billing, with WhatsApp reminders.',
    serviceType: 'Hospital management software development',
    badge: 'Healthcare software',
    line1: 'Hospital management',
    line2: 'software that cuts the paperwork.',
    intro:
      'Appointments, patient records, billing, pharmacy and lab reports in one connected system. We build hospital and clinic software around how your doctors and front desk actually work.',
    keywords: ['Clinic management software', 'Hospital billing software', 'OPD / IPD software', 'Patient management system', 'Diagnostic lab software'],
    features: [
      { t: 'Appointments & OPD', d: 'Online booking, token queues and doctor schedules.' },
      { t: 'IPD & bed management', d: 'Admissions, ward and bed allocation, discharge summaries.' },
      { t: 'Electronic medical records', d: 'Patient history, prescriptions and reports in one place.' },
      { t: 'Hospital billing & insurance', d: 'Package billing, TPA and insurance claims, GST-ready invoices.' },
      { t: 'Pharmacy & lab', d: 'Stock, expiry tracking, lab orders and digital reports.' },
      { t: 'WhatsApp reminders', d: 'Appointment, follow-up and report-ready alerts for patients.' },
    ],
    audience: ['Multi-speciality hospitals', 'Clinics & polyclinics', 'Diagnostic centres & labs', 'Dental, eye & IVF centres'],
    outcomes: [
      { t: 'Shorter queues', d: 'Online booking and tokens reduce waiting-room crowding.' },
      { t: 'Accurate billing', d: 'No missed charges and faster insurance claims.' },
      { t: 'Better patient care', d: 'Doctors see complete history in seconds.' },
    ],
    faqs: [
      {
        q: 'Which is the best hospital management software for a small hospital or clinic?',
        a: 'The best HMS is one your front desk, doctors and billing team find easy, and that fits how your hospital runs. Ready-made systems work for standard clinics; custom hospital software suits multi-department hospitals or unique workflows. We assess your needs and recommend honestly.',
      },
      {
        q: 'Does the software handle hospital billing and insurance?',
        a: 'Yes. It covers OPD and IPD billing, package billing, TPA and insurance claims, discounts, refunds and GST-ready invoices.',
      },
      {
        q: 'Is patient data secure?',
        a: 'Yes. We use role-based access, encrypted connections, audit logs and regular backups, so only authorised staff can see patient records.',
      },
      {
        q: 'Can patients book appointments online or on WhatsApp?',
        a: 'Yes. Patients can book through your website or a WhatsApp bot and receive automatic reminders and report-ready alerts.',
      },
    ],
    related: ['business-process-automation', 'mobile-app-development', 'crm-software-development'],
  },
  {
    kind: 'industries',
    slug: 'restaurant-billing-software',
    label: 'Restaurant Billing Software',
    icon: 'utensils',
    title: 'Restaurant Billing Software & POS with WhatsApp Ordering',
    description:
      'Restaurant billing and POS software: KOT, table management, online orders, inventory, CRM and WhatsApp ordering for restaurants, cafés, cloud kitchens and QSR chains.',
    serviceType: 'Restaurant POS and billing software development',
    badge: 'Restaurant software',
    line1: 'Restaurant software',
    line2: 'from first order to repeat guest.',
    intro:
      'Billing, KOTs, tables, online orders and customer follow-ups usually live in different apps. We build restaurant POS, CRM and WhatsApp ordering systems that work as one.',
    keywords: ['Restaurant POS software', 'Billing software for restaurants', 'Cloud kitchen software', 'KOT software', 'Restaurant CRM'],
    features: [
      { t: 'Fast billing & POS', d: 'Quick billing, split bills, discounts and GST invoices.' },
      { t: 'KOT & kitchen display', d: 'Orders flow straight to the kitchen, no paper slips.' },
      { t: 'Table & order management', d: 'Dine-in, takeaway and delivery in one screen.' },
      { t: 'WhatsApp ordering bot', d: 'Customers order and pay on WhatsApp without commission.' },
      { t: 'Inventory & recipes', d: 'Raw material tracking with recipe-level consumption.' },
      { t: 'Customer CRM & offers', d: 'Birthdays, loyalty and win-back messages sent automatically.' },
    ],
    audience: ['Restaurants & fine dining', 'Cafés & bakeries', 'Cloud kitchens', 'QSR & multi-outlet chains'],
    outcomes: [
      { t: 'Faster service', d: 'Orders reach the kitchen instantly.' },
      { t: 'Lower food cost', d: 'Know exactly where stock is going.' },
      { t: 'More repeat guests', d: 'Automatic offers bring customers back.' },
    ],
    faqs: [
      {
        q: 'Which is the best billing software for a restaurant?',
        a: 'Choose software that bills fast at peak hours, prints KOTs reliably, tracks inventory and helps you bring customers back. If ready-made POS systems don’t fit your outlets or charge heavily per feature, a custom POS and CRM can cost less over time.',
      },
      {
        q: 'Can customers order directly on WhatsApp?',
        a: 'Yes. A WhatsApp ordering bot lets customers browse the menu, order and pay, which cuts aggregator commissions on repeat customers.',
      },
      {
        q: 'Does it support multiple outlets?',
        a: 'Yes. You can manage menus, prices, stock and reports across outlets from one central dashboard.',
      },
      {
        q: 'Does the restaurant software work if the internet goes down?',
        a: 'Billing can be designed to work offline and sync when the connection is back, so service never stops.',
      },
    ],
    related: ['crm-software-development', 'business-process-automation', 'mobile-app-development'],
  },
  {
    kind: 'industries',
    slug: 'school-management-software',
    label: 'School Management Software',
    icon: 'cap',
    title: 'School Management Software — Fees, Attendance & Parent App',
    description:
      'School management software for schools, colleges and coaching centres: admissions, online fee collection, attendance, exams, timetables, transport and a parent app with WhatsApp alerts.',
    serviceType: 'School management software development',
    badge: 'Education software',
    line1: 'School management',
    line2: 'software that parents love too.',
    intro:
      'Admissions, fees, attendance, exams and parent communication in one simple system. We build school and college ERP software that saves office time and keeps parents informed.',
    keywords: ['School ERP software', 'Fee management software', 'College management system', 'Coaching centre software', 'Parent communication app'],
    features: [
      { t: 'Admissions & enquiries', d: 'Online applications, enquiry tracking and student records.' },
      { t: 'Fee management', d: 'Online fee payment, receipts, concessions and due reminders.' },
      { t: 'Attendance', d: 'Student and staff attendance with instant parent alerts.' },
      { t: 'Exams & report cards', d: 'Marks entry, grading and printable report cards.' },
      { t: 'Timetable & transport', d: 'Class schedules, bus routes and pickup notifications.' },
      { t: 'Parent app & WhatsApp', d: 'Homework, circulars and results delivered to parents.' },
    ],
    audience: ['CBSE, ICSE & state board schools', 'Colleges & universities', 'Coaching & tuition centres', 'Preschools & play schools'],
    outcomes: [
      { t: 'Faster fee collection', d: 'Online payments and automatic reminders.' },
      { t: 'Less office work', d: 'Reports, receipts and certificates in clicks.' },
      { t: 'Happier parents', d: 'Real-time updates on attendance and progress.' },
    ],
    faqs: [
      {
        q: 'Which is the best school management software in India?',
        a: 'The best one fits your school’s size, board and processes, collects fees online smoothly and is simple enough for teachers and parents. We can tailor a system to your school instead of making staff adapt to a generic one.',
      },
      {
        q: 'Can parents pay school fees online?',
        a: 'Yes. Parents can pay through UPI, cards or net banking, and receipts and due reminders are sent automatically.',
      },
      {
        q: 'Is there a mobile app for parents and teachers?',
        a: 'Yes. Parents get attendance, homework, results and circulars; teachers can mark attendance and post updates from their phones.',
      },
      {
        q: 'Can the software manage multiple branches?',
        a: 'Yes. Multi-branch schools and coaching chains can manage every campus from one central dashboard.',
      },
    ],
    related: ['mobile-app-development', 'business-process-automation', 'erp-software-development'],
  },
  {
    kind: 'industries',
    slug: 'jewellery-software',
    label: 'Jewellery Software & Ecommerce',
    icon: 'gem',
    title: 'Jewellery Software — Billing, Inventory & Luxury Ecommerce',
    description:
      'Jewellery billing and inventory software with tag and barcode tracking, gold rate updates, old-gold exchange and schemes, plus luxury jewellery ecommerce websites that build trust.',
    serviceType: 'Jewellery software and ecommerce development',
    badge: 'Jewellery & luxury',
    line1: 'Jewellery software',
    line2: 'as precise as your craft.',
    intro:
      'From the showroom counter to your online store, we build jewellery billing, inventory and ecommerce systems that handle weight, purity and making charges correctly, and help buyers trust you online.',
    keywords: ['Jewellery billing software', 'Jewellery inventory software', 'Gold shop software', 'Jewellery ecommerce website', 'Luxury ecommerce'],
    features: [
      { t: 'Billing with live gold rates', d: 'Weight, purity, wastage and making charges calculated correctly.' },
      { t: 'Tag & barcode inventory', d: 'Track every piece across counters, branches and karigars.' },
      { t: 'Old gold & exchange', d: 'Exchange, buy-back and melting records.' },
      { t: 'Savings schemes', d: 'Monthly gold scheme collection with reminders.' },
      { t: 'Luxury ecommerce', d: 'Premium online catalogue, secure checkout and certificates.' },
      { t: 'Customer CRM', d: 'Anniversaries, birthdays and new-collection alerts on WhatsApp.' },
    ],
    audience: ['Jewellery showrooms', 'Gold & diamond retailers', 'Jewellery manufacturers', 'Luxury & D2C brands'],
    outcomes: [
      { t: 'Zero stock mismatch', d: 'Every tag accounted for, every day.' },
      { t: 'Faster billing', d: 'Accurate bills in seconds at the counter.' },
      { t: 'Sell online with trust', d: 'A premium store that matches your brand.' },
    ],
    faqs: [
      {
        q: 'Which is the best software for a jewellery shop?',
        a: 'A good jewellery system calculates weight, purity, wastage and making charges accurately, tracks every tagged piece and handles old-gold exchange and schemes. If you also sell online, choose one that syncs inventory with your ecommerce store.',
      },
      {
        q: 'Can you build an ecommerce website for jewellery?',
        a: 'Yes. We build luxury jewellery ecommerce sites with high-quality product galleries, certificate display, secure payments and inventory synced with your store.',
      },
      {
        q: 'Does the billing update gold rates automatically?',
        a: 'Gold and silver rates can be updated daily, manually or through a rate feed, and every bill uses the current rate.',
      },
      {
        q: 'Is the software GST compliant?',
        a: 'Yes. Bills include the correct GST treatment for metal value and making charges.',
      },
    ],
    related: ['website-development', 'inventory-management-software', 'crm-software-development'],
  },
  {
    kind: 'industries',
    slug: 'real-estate-crm-software',
    label: 'Real Estate CRM Software',
    icon: 'home',
    title: 'Real Estate CRM Software & Property Websites',
    description:
      'Real estate CRM for builders, developers, brokers and interior firms: lead capture from portals and ads, site-visit scheduling, WhatsApp follow-ups, inventory, plus premium property websites.',
    serviceType: 'Real estate CRM and website development',
    badge: 'Real estate & interiors',
    line1: 'Real estate CRM',
    line2: 'that turns enquiries into bookings.',
    intro:
      'Leads from portals, ads and walk-ins go cold when follow-up is slow. We build real estate CRMs and premium property websites that capture every enquiry and keep your sales team on it.',
    keywords: ['CRM for builders', 'Property management software', 'Real estate lead management', 'Interior design CRM', 'Real estate website development'],
    features: [
      { t: 'Portal & ad lead capture', d: '99acres, MagicBricks, Housing, Meta and Google leads in one place.' },
      { t: 'Site-visit scheduling', d: 'Book, confirm and remind visits automatically.' },
      { t: 'Unit inventory', d: 'Live availability, pricing and booking status by tower and floor.' },
      { t: 'WhatsApp follow-ups', d: 'Brochures, price sheets and reminders sent on time.' },
      { t: 'Bookings & payments', d: 'Booking forms, payment schedules and demand letters.' },
      { t: 'Premium property sites', d: 'Project websites with galleries, walkthroughs and lead forms.' },
    ],
    audience: ['Builders & developers', 'Real estate brokers & channel partners', 'Interior design firms', 'Property managers'],
    outcomes: [
      { t: 'Faster follow-up', d: 'Every lead contacted in minutes, not days.' },
      { t: 'More site visits', d: 'Automatic reminders reduce no-shows.' },
      { t: 'Clear pipeline', d: 'Know which projects and agents convert best.' },
    ],
    faqs: [
      {
        q: 'Which is the best CRM for real estate in India?',
        a: 'Look for a CRM that pulls leads from property portals and ads automatically, schedules site visits, follows up on WhatsApp and tracks unit inventory. A CRM built around your sales process avoids paying for features you never use.',
      },
      {
        q: 'Can the CRM pull leads from 99acres, MagicBricks and Housing.com?',
        a: 'Yes. Leads from major portals, Meta and Google ads and your website can flow straight into the CRM and be assigned to agents automatically.',
      },
      {
        q: 'Do you build websites for real estate projects?',
        a: 'Yes. We build premium project and brand websites with galleries, floor plans, virtual tours and lead capture connected to your CRM.',
      },
      {
        q: 'Is it suitable for interior design businesses?',
        a: 'Yes. Interior firms can track leads, site measurements, quotations, project stages and payments in the same system.',
      },
    ],
    related: ['crm-software-development', 'website-development', 'business-process-automation'],
  },
  {
    kind: 'industries',
    slug: 'inventory-management-software',
    label: 'Inventory & Distribution Software',
    icon: 'truck',
    title: 'Inventory Management Software for Distributors & Wholesalers',
    description:
      'Inventory and distribution management software: multi-warehouse stock, orders, dispatch, salesman app, route tracking and live dashboards for distributors, wholesalers and logistics.',
    serviceType: 'Inventory and distribution management software development',
    badge: 'Logistics & distribution',
    line1: 'Inventory software',
    line2: 'with stock you can trust.',
    intro:
      'When stock lives in spreadsheets, orders get missed and money gets stuck. We build inventory, order and distribution systems that show real-time stock and orders across every warehouse and route.',
    keywords: ['Distribution management software', 'Warehouse management system', 'Stock management software', 'Order management system', 'Logistics software'],
    features: [
      { t: 'Multi-warehouse stock', d: 'Real-time stock by location, batch and expiry.' },
      { t: 'Order management', d: 'Orders from salesmen, retailers and WhatsApp in one queue.' },
      { t: 'Dispatch & delivery', d: 'Picking, packing, invoices and delivery tracking.' },
      { t: 'Salesman app', d: 'Field orders, collections and beat plans on mobile.' },
      { t: 'Reorder alerts', d: 'Never run out of fast-moving items.' },
      { t: 'Live dashboards', d: 'Sales, outstanding and stock value at a glance.' },
    ],
    audience: ['Distributors & stockists', 'Wholesalers', 'FMCG & pharma distribution', 'Logistics companies'],
    outcomes: [
      { t: 'Accurate stock', d: 'No more surprises during stock counts.' },
      { t: 'Faster dispatch', d: 'Orders move from booking to delivery quickly.' },
      { t: 'Better cash flow', d: 'Track outstanding payments and collect on time.' },
    ],
    faqs: [
      {
        q: 'Which is the best inventory management software for a distributor?',
        a: 'Choose software with multi-warehouse stock, batch and expiry tracking, a salesman order app and outstanding tracking. If your distribution model is unusual, a custom system avoids workarounds and fits exactly.',
      },
      {
        q: 'Can salesmen place orders from the field?',
        a: 'Yes. A mobile salesman app lets your team place orders, record collections and follow beat plans, even offline.',
      },
      {
        q: 'Does it integrate with Tally or our accounting software?',
        a: 'Yes. Invoices, receipts and stock movements can sync with Tally and other accounting systems.',
      },
      {
        q: 'Can it track batches and expiry dates?',
        a: 'Yes. Batch-wise and expiry-wise tracking with FEFO dispatch is supported, which is essential for pharma and FMCG.',
      },
    ],
    related: ['erp-software-development', 'mobile-app-development', 'business-process-automation'],
  },
]

export const landingPath = (l: Landing) => `/${l.kind}/${l.slug}`
export const findLanding = (kind: string, slug: string) => LANDINGS.find((l) => l.kind === kind && l.slug === slug)
export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug)
export const SERVICE_LANDINGS = LANDINGS.filter((l) => l.kind === 'solutions')
export const INDUSTRY_LANDINGS = LANDINGS.filter((l) => l.kind === 'industries')
