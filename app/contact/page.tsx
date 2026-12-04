import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';
import { Faq } from '@/components/Faq';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = siteMetadata({
  title: 'Contact AirFryersBuy.com — Report a Price, Suggest a Model, Partnerships',
  description:
    'Contact AirFryersBuy.com: report a wrong price or a mistake in a review, suggest an air fryer for us to review, or ask about partnerships and press. We reply within 2 working days.',
  path: '/contact',
  keywords: [
    'contact airfryersbuy',
    'report wrong air fryer price',
    'suggest air fryer review',
    'air fryer review request',
    'airfryersbuy email',
  ],
});

const REASONS = [
  {
    n: '01',
    title: 'Wrong price or out-of-date information',
    body: 'Prices change fast, especially on Amazon. If a price on our site no longer matches the price you see, tell us the model, the price you saw, and the date — we check it and correct the page, and we label every price with the date it was checked.',
  },
  {
    n: '02',
    title: 'A mistake in a review',
    body: 'Wrong capacity, wrong wattage, a model number that does not match the link — we would rather hear it from you than leave it wrong. Tell us the page, the exact sentence, and what it should say. We correct errors quickly and we do not hide corrections.',
  },
  {
    n: '03',
    title: 'Suggest a model to review',
    body: 'Own an air fryer we have not covered, or seen a new model launching in the UK or USA? Tell us the brand and model number, where it is sold, and what it costs. We add suggestions to our review list and prioritise the models readers ask for most.',
  },
  {
    n: '04',
    title: 'Partnerships, press and advertising',
    body: 'For press, partnerships, affiliate or advertising enquiries, use the same email address with the subject “Partnership”. One thing is not negotiable: no payment changes a score or a ranking. Paid placements are never presented as reviews.',
  },
];

const STEPS = [
  {
    n: '1',
    title: 'You write to us',
    body: 'Use the form below or email hello@airfryersbuy.com directly. The more detail you give — model name, page, price you saw, a link or a screenshot — the faster we can act.',
  },
  {
    n: '2',
    title: 'We check it',
    body: 'Price reports and mistakes are checked against the manufacturer listing, the retailer listing and, where possible, published independent tests. We do not correct a page on the basis of one unverified comment.',
  },
  {
    n: '3',
    title: 'We reply and fix it',
    body: 'We aim to reply within 2 working days. If you reported an error, we tell you what we found and what we changed. If you suggested a model, we tell you whether it is on our review list.',
  },
];

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact AirFryersBuy.com',
  url: 'https://airfryersbuy.com/contact',
  about: {
    '@type': 'Organization',
    name: 'AirFryersBuy.com',
    url: 'https://airfryersbuy.com',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@airfryersbuy.com',
      contactType: 'customer support',
      availableLanguage: ['English'],
    },
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <p className="eyebrow mt-6 text-accent">We read every message</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">
        Contact
        <br />
        AirFryersBuy
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-neutral-600">
        Spotted a wrong price, a mistake in a review, or a model we should be testing? Tell us —
        that is how this site stays honest. We are a small independent review site, not a
        call centre, so every message is read by the people who write the reviews, and we
        correct errors quickly rather than leaving them up.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Before you write, it is worth checking the page that answers most questions: the{' '}
        <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">
          buying guide
        </Link>{' '}
        covers size, dual vs single basket and budget, the{' '}
        <Link href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">
          How We Test
        </Link>{' '}
        page explains our scoring, and the FAQ at the bottom of this page answers the most
        common questions about contacting us. If your question is about which air fryer to buy,
        the ranked lists —{' '}
        <Link href="/best-air-fryers-uk" className="font-bold underline underline-offset-4 hover:text-accent">
          Best Air Fryer UK
        </Link>{' '}
        and{' '}
        <Link href="/best-air-fryers-usa" className="font-bold underline underline-offset-4 hover:text-accent">
          Best Air Fryer USA
        </Link>{' '}
        — are the fastest answer.
      </p>

      <div className="mt-8 border-2 border-ink bg-smoke p-6 shadow-hard sm:p-8">
        <p className="eyebrow text-accent">Email us directly</p>
        <p className="mt-2 text-2xl font-black sm:text-3xl">hello@airfryersbuy.com</p>
        <p className="mt-3 leading-relaxed text-neutral-600">
          This is the only contact address for the site. There is no phone number and no postal
          address — we are an online review site, and email is how we handle everything, from
          price corrections to partnership enquiries. We aim to reply within{' '}
          <strong className="text-ink">2 working days</strong>, usually faster for price
          corrections.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          Please do not send passwords, payment details or Amazon account information. We will
          never ask you for them, and we cannot help with an Amazon order, delivery or return —
          for that, contact Amazon or the retailer you bought from.
        </p>
      </div>

      <h2 className="display mt-14 text-3xl">What can we help with?</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {REASONS.map((r) => (
          <section key={r.n} className="border-2 border-ink p-6">
            <p className="display text-5xl text-accent">{r.n}</p>
            <h3 className="display mt-3 text-xl">{r.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">{r.body}</p>
          </section>
        ))}
      </div>

      <ContactForm />

      <h2 className="display mt-14 text-3xl">What happens next?</h2>
      <div className="mt-8 space-y-6">
        {STEPS.map((s) => (
          <section key={s.n} className="border-t-2 border-ink pt-6">
            <p className="display text-4xl text-accent">{s.n}</p>
            <h3 className="display mt-2 text-2xl">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-600">{s.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-12 border-2 border-ink bg-smoke p-6 shadow-hard">
        <h2 className="display text-2xl">What to include in your message</h2>
        <p className="mt-2 leading-relaxed text-neutral-600">
          A short message with the right details gets fixed in minutes; a vague one takes days
          of back-and-forth. If you can, include:
        </p>
        <ul className="mt-4 space-y-2 leading-relaxed">
          <li>— <strong>The exact model name</strong>, including the model number (for example, Ninja AF400UK, not just “the Ninja”).</li>
          <li>— <strong>The page you saw it on</strong> — the article or review URL, or the section heading.</li>
          <li>— <strong>What is wrong, and what it should say</strong> — the price you saw, the correct capacity, or a link to the manufacturer listing.</li>
          <li>— <strong>When you saw it</strong> — prices move daily, so the date matters.</li>
          <li>— <strong>A screenshot or link</strong>, if you have one. It helps, but it is not required.</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">
          We will never share your email address or your message with anyone else, and we will
          not add you to a mailing list. There is no newsletter on this site. If you would like
          us to reply, make sure the email address you write from is one you check.
        </p>
      </section>

      <div className="mt-12">
        <Faq
          withJsonLd
          items={[
            {
              q: 'How quickly will you reply?',
              a: 'We aim to reply within 2 working days. Price corrections are usually answered fastest, because they are the most time-sensitive. If you have not heard back after 3 working days, please send your message again — it may have gone to spam.',
            },
            {
              q: 'Can you help with my Amazon order, delivery or return?',
              a: 'No — we cannot. We are an independent review site and we do not sell air fryers or handle orders. For a delivery, return or refund, contact Amazon or the retailer you bought from, using the order details in your Amazon account.',
            },
            {
              q: 'Can you recommend an air fryer for me personally?',
              a: 'We can point you to the right list, but a personal recommendation needs your household size, your budget and your worktop space. Tell us those three things in your message and we will reply with the models from our ranked lists that fit. We do not recommend models we have not reviewed.',
            },
            {
              q: 'Will you review the air fryer I suggested?',
              a: 'We add reader suggestions to our review list and prioritise the models most readers ask for. We cannot promise a date for any one model, because a proper review means gathering published independent tests and owner feedback first — we do not write a review from a spec sheet alone.',
            },
            {
              q: 'Do you accept free products or sponsored reviews?',
              a: 'No payment, free product or sponsorship changes a score or a ranking, and we do not publish sponsored reviews presented as independent ones. Partnership enquiries are welcome, but the editorial rule is fixed — see our affiliate disclosure for how the site is funded.',
            },
            {
              q: 'Is there a phone number I can call?',
              a: 'No. Email is the only way to contact us. It also means there is a written record of price reports and corrections, which is how we keep the site accurate.',
            },
          ]}
        />
      </div>

      <p className="mt-12 text-sm leading-relaxed text-neutral-600">
        Still not sure where to start? Read{' '}
        <Link href="/about" className="font-bold underline underline-offset-4 hover:text-accent">
          About AirFryersBuy
        </Link>{' '}
        to see how the site works, or{' '}
        <Link href="/affiliate-disclosure" className="font-bold underline underline-offset-4 hover:text-accent">
          our affiliate disclosure
        </Link>{' '}
        to see how we are funded. Every purchase made through a link on this site may earn us a
        small commission at no extra cost to you — it never changes a score.
      </p>
    </div>
  );
}
