import type { Metadata } from 'next';
import Link from 'next/link';
import { euPicks, EU_PRICE_NOTE, getBuyUrl, getPrice } from '@/data/airfryers';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { ProductCard } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Faq } from '@/components/Faq';
import { AffiliateNote, BuyButton } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Best Air Fryers EU 2027 — EUR Prices, EU Models Ranked',
  description:
    'Best air fryers in the EU for 2027: AF400EU, FlexDrawer AF500EU, SL400EU and Cosori dual ranked with EUR prices, 220–240V models and honest pros and cons.',
  path: '/eu',
  ogImage: 'https://airfryersbuy.com/images/best-dual-basket-air-fryer/best-dual-basket-air-fryer-featured.webp',
  keywords: ['best air fryer eu', 'best air fryer europe', 'air fryer eur price', 'ninja af400eu', 'cosori dual basket eu'],
  languages: {
    'en-GB': 'https://airfryersbuy.com/best-air-fryers-uk',
    'en-US': 'https://airfryersbuy.com/best-air-fryers-usa',
    'en-EU': 'https://airfryersbuy.com/eu',
    'x-default': 'https://airfryersbuy.com/',
  },
});

const FAQS = [
  {
    q: 'What is the best air fryer to buy in the EU in 2027?',
    a: 'For most families, the Ninja Foodi MAX Dual Zone AF400EU (9.4/10, €195 on Amazon.de in Dec 2026). Two 4.75L drawers cook a main and a side together and finish at the same time. For value, the Cosori Dual Basket 8.5L CAF-R903 at €99.98 is the pick.',
  },
  {
    q: 'Can I buy a UK or US air fryer for an EU kitchen?',
    a: 'No. UK models have a Type G plug, and US models run on 110–120V — plugging a US air fryer into a 220–240V EU socket can destroy it and is a fire risk. Always buy the EU model code (for example AF400EU, SL400EU, AF500EU) and confirm the plug type on the listing.',
  },
  {
    q: 'Are the EUR prices on this page live?',
    a: 'No. EU prices were checked 7–21 Dec 2026 from Amazon.de and EU retailer listings and they move often. Always check the current price, seller and plug type on Amazon before buying.',
  },
  {
    q: 'How big an air fryer do I need in Europe?',
    a: '1–2 people: a 5.5–6.2L single drawer. 3–4 people: 6L single or 8.5L dual. 5 or more: 9.5L dual zone or the 10.4L FlexDrawer MegaZone. Check the size of each basket, not just the headline litres.',
  },
];

export default function EuHomePage() {
  const ranked = [...euPicks].sort((a, b) => b.rating - a.rating);
  const top = ranked[0];
  const top5 = ranked.slice(0, 5);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />
      {/* EU HERO */}
      <section className="border-b-2 border-ink bg-[#fff7f0]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="eyebrow text-accent">Best Air Fryer EU 2027 — EUR Prices · 220–240V Models</p>
          <h1 className="display mt-4 text-5xl leading-[0.98] sm:text-7xl">
            The best air fryers <span className="text-accent">in the EU.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
            European models only — correct voltage, continental plug, prices in euros. No UK
            imports, no US 110V mistakes. Pick your size, find your score, check the price.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/best-air-fryers-eu"
              className="inline-block bg-accent px-6 py-3 font-extrabold uppercase tracking-wide text-white hover:bg-accent-dark"
            >
              Read the EU ranking →
            </Link>
            <Link
              href="/compare"
              className="inline-block border-2 border-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white"
            >
              Compare EU models →
            </Link>
          </div>

          {/* #1 EU pick */}
          <div className="mt-10 flex flex-wrap border-2 border-ink bg-white shadow-hard">
            <div className="min-w-0 flex-1 basis-[420px] p-6 sm:p-8">
              <p className="eyebrow text-accent">Our #1 in the EU — {top.rating.toFixed(1)}/10</p>
              <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">
                <Link href={`/reviews/${top.slug}`} className="hover:text-accent">
                  {top.name}
                </Link>
              </h2>
              <p className="mt-3 leading-relaxed text-neutral-600">{top.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                <span className="font-extrabold uppercase tracking-wide">Buy this if</span> you cook
                for a family and want a main and a side finished together.{' '}
                <span className="font-extrabold uppercase tracking-wide">Skip this if</span> your
                worktop is narrow — look at the stacked SL400EU instead.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="display text-3xl">{getPrice(top, 'eu')}</span>
                <BuyButton href={getBuyUrl(top, 'eu')} big label="Check EU Price on Amazon" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-500">{EU_PRICE_NOTE}</p>
            </div>
            {top.image && (
              <div className="flex min-w-0 flex-1 basis-[300px] items-center justify-center bg-ink p-6">
                <Link href={`/reviews/${top.slug}`} aria-label={`${top.name} — read the full review`}>
                  <img
                    src={top.image}
                    alt={top.name}
                    title={top.name}
                    loading="eager"
                    fetchPriority="high"
                    className="h-64 w-full border-2 border-white/30 bg-white object-contain p-2 sm:h-72"
                  />
                </Link>
              </div>
            )}
          </div>
          <AffiliateNote />
        </div>
      </section>

      {/* EU RANKED LIST */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="eyebrow text-accent">Every EU fryer we recommend</p>
        <h2 className="display mt-2 text-3xl sm:text-5xl">All the EU air fryers, ranked</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
          Eight European models scored out of 10, with EUR prices checked in Dec 2026. Dual
          drawers for families, quiet single drawers for couples, and one honest budget dual
          around €100.
        </p>
        <ol className="mt-8 space-y-6">
          {ranked.map((p, i) => (
            <li key={p.slug} className="min-w-0">
              <ProductCard product={p} rank={i + 1} region="eu" />
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-neutral-500">{EU_PRICE_NOTE}</p>
      </section>

      {/* VOLTAGE WARNING */}
      <section className="border-y-2 border-ink bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="eyebrow text-[#ff8a4d]">Before you buy in Europe</p>
          <h2 className="display mt-2 text-3xl sm:text-5xl">Check the model code, voltage and plug</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <section className="border-2 border-white/30 p-5">
              <h3 className="display text-xl">EU model codes</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Look for EU in the code: AF400EU, AF500EU, SL400EU, AF180EU. The same machine
                with UK in the code has a UK plug.
              </p>
            </section>
            <section className="border-2 border-white/30 p-5">
              <h3 className="display text-xl">220–240V only</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                US air fryers run on 110–120V. A plug adapter does not change voltage — never
                plug a US model into an EU socket.
              </p>
            </section>
            <section className="border-2 border-white/30 p-5">
              <h3 className="display text-xl">Plug type varies</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Most of the EU uses Type C/F plugs, but sellers ship different variants.
                Confirm the plug on the listing before you pay.
              </p>
            </section>
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="border-b-2 border-ink bg-smoke">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="eyebrow text-accent">Side by side · EU</p>
          <h2 className="display mt-2 text-3xl sm:text-5xl">Compare the EU top 5</h2>
          <div className="mt-8">
            <ComparisonTable products={top5} region="eu" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/best-air-fryers-eu" className="inline-block border-2 border-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">
              Full EU guide →
            </Link>
            <Link href="/best-dual-basket-air-fryer" className="inline-block border-2 border-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">
              Best Dual Basket →
            </Link>
            <Link href="/buying-guide" className="inline-block border-2 border-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">
              Buying guide →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-12 pb-16">
        <p className="eyebrow text-accent">Questions</p>
        <h2 className="display mt-2 text-3xl sm:text-5xl">EU air fryer FAQ</h2>
        <div className="mt-8">
          <Faq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
