import type { Metadata } from 'next';
import Link from 'next/link';
import { euPicks, EU_PRICE_NOTE, getBuyUrl, getPrice } from '@/data/airfryers';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { ProductCard } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Faq } from '@/components/Faq';
import { AffiliateNote, Breadcrumbs, BuyButton } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Best Air Fryers EU 2027: AF400EU vs FlexDrawer vs Cosori',
  description:
    'Best air fryers EU 2027: Ninja AF400EU, FlexDrawer AF500EU, SL400EU and Cosori Dual Basket compared on basket size, EUR price, voltage and plug.',
  path: '/best-air-fryers-eu',
  ogImage: 'https://airfryersbuy.com/images/best-dual-basket-air-fryer/best-dual-basket-air-fryer-featured.webp',
  keywords: [
    'best air fryer eu',
    'best air fryer europe',
    'ninja af400eu',
    'ninja af500eu flexdrawer',
    'ninja sl400eu',
    'cosori dual basket 8.5l',
    'air fryer eur',
  ],
  languages: {
    'en-GB': 'https://airfryersbuy.com/best-air-fryers-uk',
    'en-US': 'https://airfryersbuy.com/best-air-fryers-usa',
    'en-EU': 'https://airfryersbuy.com/best-air-fryers-eu',
    'x-default': 'https://airfryersbuy.com/',
  },
});

const FAQS = [
  {
    q: 'Which air fryer should I buy in the EU?',
    a: 'Families: Ninja AF400EU (€195, Dec 2026). Big families and whole chicken: FlexDrawer AF500EU (€231.99). Narrow kitchen: Double Stack SL400EU (€169.99). Budget dual: Cosori Dual Basket 8.5L (€99.98). One quiet drawer: Cosori TurboBlaze 6L (€107.99).',
  },
  {
    q: 'What does EU mean in Ninja model codes like AF400EU?',
    a: 'It is the European version: 220–240V with a continental plug. AF400UK is the same machine with a UK Type G plug, and US DualZone models are 110–120V. In an EU kitchen, always buy the EU code and confirm the plug type on the listing.',
  },
  {
    q: 'Is a dual-basket air fryer worth it in Europe?',
    a: 'Yes for three or more people, or anyone cooking a main and a side together. SYNC cooking finishes both baskets at once. For one or two people, a 6L single drawer like the TurboBlaze is cheaper, quieter and easier to wash.',
  },
  {
    q: 'Why are EU prices different from UK and US prices?',
    a: 'Different models, voltage, plugs, VAT and sellers. EUR prices here were checked 7–21 Dec 2026 on Amazon.de and EU retailers. They move often, especially Ninja models, so check the current price before buying.',
  },
  {
    q: 'Do you earn money if I buy through your EU links?',
    a: 'Yes. As an Amazon Associate we earn from qualifying purchases through links on this page, at no extra cost to you. It does not affect our scores or rankings.',
  },
];

export default function BestAirFryersEuPage() {
  const ranked = [...euPicks].sort((a, b) => b.rating - a.rating);
  const top3 = ranked.slice(0, 3);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Air Fryers EU 2027',
    itemListElement: ranked.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/reviews/${p.slug}`,
    })),
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'EU', item: `${SITE_URL}/eu` },
      { '@type': 'ListItem', position: 3, name: 'Best Air Fryers EU', item: `${SITE_URL}/best-air-fryers-eu` },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />
      <Breadcrumbs items={[{ label: 'EU', href: '/eu' }, { label: 'Best Air Fryers EU' }]} />
      <p className="eyebrow mt-6 text-accent">Updated Dec 2026 · EUR prices · 220–240V EU models</p>
      <h1 className="display mt-3 text-4xl leading-[0.98] sm:text-6xl">
        Best Air Fryers EU 2027: <span className="text-accent">the right EU model, at the right EUR price.</span>
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-600">
        Which air fryer should you actually buy in Europe — and how do you avoid the UK-plug and
        US-voltage versions of the same machine? This guide ranks eight real EU models by basket
        size, cooking power, worktop fit and dated EUR price, so you can choose in minutes and
        order the correct model code first time.
      </p>
      <AffiliateNote />

      {/* TOP 3 */}
      <h2 className="display mt-12 text-3xl sm:text-5xl" title="Top 3 EU picks — then all 8 ranked">Top 3 EU picks — then all 8 ranked</h2>
      <div className="top3-grid mt-6">
        {top3.map((p, i) => (
          <section key={p.slug} className={`top3-card${i === 0 ? ' winner' : ''}`} aria-label={`${i + 1} ${p.name}`}>
            <div className="top3-head">
              <span className="top3-rank" title={`Ranked #${i + 1} in this guide — our score is on the right`} aria-label={`Ranked #${i + 1}`}>Ranked #{i + 1}</span>
              <span className="top3-head-score" aria-label={`Our score ${p.rating.toFixed(1)} out of 10`}>{p.rating.toFixed(1)}/10</span>
            </div>
            {p.image && (
              <Link href={`/reviews/${p.slug}`} aria-label={`${p.name} — read the full review`}>
                <img src={p.image} alt={p.name} title={p.name} loading={i === 0 ? 'eager' : 'lazy'} className="top3-image" />
              </Link>
            )}
            <p className="top3-badge">{p.badge}</p>
            <h3 className="top3-title">
              <Link href={`/reviews/${p.slug}`}>{p.name}</Link>
            </h3>
            <div className="top3-chips">
              <span>{p.capacity}</span>
              <span>{p.power}</span>
              <span>Checked Dec 2026</span>
            </div>
            <p className="top3-why">{p.tagline}</p>
            <div className="top3-foot">
              <p className="top3-price">{getPrice(p, 'eu')}</p>
              <div className="top3-buy">
                <BuyButton href={getBuyUrl(p, 'eu')} label="Check EU Price" title={`Check the current Amazon price for ${p.name} — opens Amazon in a new tab (affiliate link)`} />
              </div>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-4 text-xs text-neutral-500">{EU_PRICE_NOTE}</p>

      {/* TABLE */}
      <h2 className="display mt-12 text-3xl sm:text-5xl" title="EU air fryers compared">EU air fryers compared</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Read basket size first, then power, then price. A 9.5L dual is two 4.75L drawers — great
        for a main plus a side, wrong for a whole large chicken. The 10.4L FlexDrawer is the
        opposite: one giant drawer that splits when you need two zones.
      </p>
      <div className="mt-6">
        <ComparisonTable products={ranked} region="eu" />
      </div>

      {/* RANKED CARDS */}
      <h2 className="display mt-12 text-3xl sm:text-5xl" title="The 8 best EU air fryers, ranked">The 8 best EU air fryers, ranked</h2>
      <ol className="mt-8 space-y-6">
        {ranked.map((p, i) => (
          <li key={p.slug} className="min-w-0">
            <ProductCard product={p} rank={i + 1} region="eu" />
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-neutral-500">{EU_PRICE_NOTE}</p>

      {/* BUYING ADVICE */}
      <h2 className="display mt-12 text-3xl sm:text-5xl" title="How to choose in Europe">How to choose in Europe</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl" title="1 · Buy the EU model code">1 · Buy the EU model code</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            AF400EU, AF500EU, SL400EU and AF180EU are the 220–240V European versions. UK codes
            end in UK and carry a Type G plug. US models are 110–120V and must never be used on
            EU mains with a travel adapter. Confirm the plug type (usually Type C/F) on the
            listing, because marketplace sellers ship different variants.
          </p>
        </section>
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl" title="2 · Match baskets to your household">2 · Match baskets to your household</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            One or two people: a 6L single drawer (TurboBlaze or AF180EU). Three to four: the
            8.5L Cosori dual or 9.5L Ninja dual. Five or more, or whole chicken: the 10.4L
            FlexDrawer MegaZone. Always judge each basket on its own — headline litres hide
            small drawers.
          </p>
        </section>
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl" title="3 · Check watts against your wiring">3 · Check watts against your wiring</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Big Ninja duals draw 2,470W. In older EU flats, avoid running one on the same
            circuit as a kettle, oven or washing machine. The Cosori dual (1,750W) and Instant
            dual (1,700W) are gentler on old wiring and still cook well.
          </p>
        </section>
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl" title="4 · Measure width, depth, height — and sink">4 · Measure width, depth, height — and sink</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            The AF400EU is about 41.5cm wide; the SL400EU is narrow but tall; the FlexDrawer
            drawer is deep and awkward in a small sink. Measure worktop, cupboard clearance and
            sink before ordering. Returns across EU borders are slower than a tape measure.
          </p>
        </section>
      </div>
      <p className="mt-6 leading-relaxed text-neutral-600">
        Still deciding between two baskets or one? Read our{' '}
        <Link href="/best-dual-basket-air-fryer" className="font-bold underline underline-offset-4 hover:text-accent">Best Dual Basket Air Fryer guide</Link>,
        the{' '}
        <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">buying guide</Link>{' '}
        for size and budget in plain English, or go back to the{' '}
        <Link href="/eu" className="font-bold underline underline-offset-4 hover:text-accent">EU homepage</Link>.
      </p>
      <AffiliateNote />

      {/* FAQ */}
      <h2 className="display mt-12 text-3xl sm:text-5xl" title="EU air fryer FAQ">EU air fryer FAQ</h2>
      <div className="mt-8">
        <Faq items={FAQS} />
      </div>
    </div>
  );
}
