import type { FaqItem } from '../components/Faq'

const cost: FaqItem = {
  q: 'How much does a custom project cost?',
  a: 'It depends on what you need: the number of features, who will use it, and the tools it has to connect with. After a free consultation, we send you a clear, itemised quote, so you know the full cost before any work starts. If your budget is limited, we can start with the features that matter most and add the rest later.',
}
const time: FaqItem = {
  q: 'How long does a project take?',
  a: 'A business website or a simple automation usually takes a few weeks. Web apps, mobile apps and ERP or CRM systems usually take a few months, depending on their size. We work in short stages and show you progress along the way, so you can try things early and give feedback. Your timeline is agreed before we begin.',
}
const ownership: FaqItem = {
  q: 'Do I own the code?',
  a: 'Yes. Once the project is complete and paid for, the code and the data are yours, with no per-user licence fees from us. You are free to run it, change it or have another team work on it later.',
}
const abroad: FaqItem = {
  q: 'Can you work with clients outside India?',
  a: 'Yes. We are based in Hyderabad and already work with businesses in the United States and the United Kingdom. We plan calls around your time zone and share regular updates online, so you always know where your project stands.',
}

/** Home page questions. */
export const HOME_FAQS: FaqItem[] = [
  cost,
  time,
  {
    q: 'Do you work with small businesses?',
    a: 'Yes, they are a big part of why we started. We have built for restaurants, schools, hospitals and local brands, not only large companies. You can begin with one small project, such as a website, a billing system or a WhatsApp bot, and grow from there at your own pace.',
  },
  ownership,
  {
    q: 'Do you support us after launch?',
    a: 'Yes. Launch day is not the end for us. We offer maintenance, monitoring, bug fixes and new features, and we help your team get comfortable using the software. We agree on the level of support that suits you, so you are never left to handle it alone.',
  },
  abroad,
]

/** The shorter list on the Contact page. */
export const CONTACT_FAQS: FaqItem[] = [cost, time, ownership, abroad]
