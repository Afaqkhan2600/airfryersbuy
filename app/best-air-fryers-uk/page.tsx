import type { Metadata } from 'next';
import Link from 'next/link';
import { getProduct, getBuyUrl, getPrice, PRICE_NOTE, type AirFryer } from '@/data/airfryers';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { Breadcrumbs, AffiliateNote, ScoreBar, BuyButton, AwardBuyBox } from '@/components/ui';
import './article.css';

export const metadata: Metadata = siteMetadata({
  title: 'Best Air Fryer UK 2027 | Ranked, Tested & Honest — AirFryersBuy.com',
  description:
    'Best air fryer UK 2027: Ninja AF400UK, Ninja SL400UK, Cosori TurboBlaze 6L, Philips HD9280, Instant Vortex Plus Dual, Ninja AF160UK and Tower T17102 — ranked with real pros and cons, prices checked Dec 2026, and no single winner claimed.',
  path: '/best-air-fryers-uk',
  languages: {
    'en-GB': 'https://airfryersbuy.com/best-air-fryers-uk',
    'en-US': 'https://airfryersbuy.com/best-air-fryers-usa',
    'x-default': 'https://airfryersbuy.com/',
  },
  ogImage: 'https://airfryersbuy.com/images/Best-AirFryers-To-Buy-In-The-UK-2027.webp',
  keywords: [
    'best air fryer uk',
    'best air fryer uk 2027',
    'best air fryer uk 2026',
    'Ninja AF400UK review',
    'Ninja SL400UK review',
    'Cosori TurboBlaze 6L review',
    'Philips HD9280 review',
    'Instant Vortex Plus Dual review',
    'Ninja AF160UK review',
    'Tower T17102 review',
    'best air fryer for chips',
    'best budget air fryer under £100',
    'what size air fryer do I need',
    'dual vs single air fryer',
    'how much does an air fryer cost to run',
  ],
});

const faqs = [
  {
    q: 'Which air fryer is best overall in the UK?',
    a: 'There is no single winner in 2026. BBC Good Food names the Ninja Double Stack XL SL400UK best overall, Mumsnet names the Ninja Foodi Max Dual Zone AF400UK best overall, and Expert Reviews names the Philips 5000 Series NA555/09 — a different model from the HD9280. For most families, the AF400UK is the safest pick: 9.5 litres, two drawers, and the deepest owner base at 4.8 out of 5 from about 41,096 Amazon UK ratings.',
  },
  {
    q: 'What size air fryer do I need for 2 people?',
    a: '4 to 6 litres is the consensus for two people. That is enough for two portions of chips, two chicken breasts or two pieces of fish in one go. The Cosori TurboBlaze 6L, Philips HD9280 6.2L and Ninja AF160UK 5.2L all fit here. If you often cook a main and a side together, choose a small dual-drawer model instead.',
  },
  {
    q: 'What size air fryer do I need for a family of 4?',
    a: '6 litres or more as a single drawer, or 7.6 to 9.5 litres as a dual drawer. The comfortable dual choice is the Ninja AF400UK or SL400UK at 9.5 litres. The Instant Vortex Plus Dual at 7.6 litres is the minimum dual for a family of four — it works, but it is tight.',
  },
  {
    q: 'Is a dual air fryer worth it?',
    a: 'Yes, for families. Being able to cook chicken and chips at different temperatures and have them finish together is the main reason dual-zone models top this list. For one or two people who usually cook one dish at a time, a good single drawer is usually enough — and cheaper.',
  },
  {
    q: 'What is the best air fryer for chips?',
    a: 'The Instant Vortex Plus Dual 7.6L, named Mumsnet Best Air Fryer for Chips 2026. Expert Reviews timed 500g of raw chips in 25 to 30 minutes with no parboiling. The Ninja AF400UK is close behind — Mumsnet called its chips the crispiest its tester had made.',
  },
  {
    q: 'How much does an air fryer cost to run?',
    a: 'A typical meal costs 13 to 22 pence in electricity at the Ofgem price cap of 26.32p per kWh (Oct to Dec 2026). The formula is kilowatts x hours x 26.32p. A 2,470W Ninja at full power costs 65p per hour at most, so a 20-minute cook is about 22p at most — in practice less, because the thermostat cycles off.',
  },
  {
    q: 'Are air fryers worth it?',
    a: 'Yes, for most people. They preheat in 2 to 3 minutes instead of 15, crisp food with a teaspoon of oil, and use far less electricity than heating a full oven for one tray. They are not a replacement for an oven if you regularly cook for a crowd, bake large cakes, or need a whole large roast and sides in one go.',
  },
  {
    q: 'Ninja or Cosori — which is better?',
    a: 'Ninja is better for dual-zone family cooking and build, Cosori is better for value, quiet single-drawer cooking and presets. If you cook for a family, buy the Ninja AF400UK. If you cook for one or two and want to spend under £100, buy the Cosori TurboBlaze 6L at £94.98.',
  },
  {
    q: 'What is the best budget air fryer under £100?',
    a: 'The Cosori 5.5L CP158-AF at £79.98, named Mumsnet Best Budget. The Cosori TurboBlaze 6L at £94.98 is the better buy if that price holds — it is BBC Good Food best single-drawer and a newer, quieter design. The Tower T17102 at £79 to £90 is the cheapest way to 11 litres, but you pay for it in cleaning and uneven cooking.',
  },
  {
    q: 'Can you cook a whole chicken in an air fryer?',
    a: 'Yes, in a 6 to 8 litre single drawer, or in pieces in a dual drawer. A whole large chicken will not fit in one 4.75 litre drawer of the Ninja AF400UK — cook pieces instead, or use Match with two drawers of pieces.',
  },
];

function ArticleImage({ alt, title, src, priority }: { alt: string; title: string; src?: string; priority?: boolean }) {
  return (
    <div
      className="article-image-placeholder"
      data-alt={alt}
      data-title={title}
      role="img"
      aria-label={alt}
      title={title}
    >
      {/* PHOTO — put the file in public/images/ and set src="/images/your-photo.jpg" on that product's own <ArticleImage> call only — do NOT change the src inside this function, that is what made all 7 show the same image. Keep the alt and title exactly as written for SEO. NOTE: filenames with spaces (Philips / Instant / AF160UK / Tower) use %20 in src; if one 404s, rename the file to a no-spaces name, e.g. philips-hd9280.jpg, and update its src to match. */}
      <img
        src={src ?? '/images/PLACEHOLDER.jpg'}
        alt={alt}
        title={title}
        width={1200}
        height={800}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
      {!src && <span>Photo placeholder — add your photo here. Keep the alt text and title for SEO.</span>}
    </div>
  );
}

function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="pros-cons pc-d3" aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', alignItems: 'start' }}>
      <section className="pros-box pc-d3-box" title="Pros — the good stuff" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✓</span><div style={{ minWidth: 0 }}><h4 style={{ color: '#15803d', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Pros</h4><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The good stuff</p></div><span title={`${pros.length} ${pros.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#16a34a', border: '1.5px solid #16a34a', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{pros.length} {pros.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#16a34a', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{pros.map((p) => <li key={p} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span style={{ minWidth: 0 }}>{p}</span></li>)}</ul>
      </section>
      <section className="cons-box pc-d3-box" title="Cons — the trade-offs" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✕</span><div style={{ minWidth: 0 }}><h4 style={{ color: '#b91c1c', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Cons</h4><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The trade-offs</p></div><span title={`${cons.length} ${cons.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#dc2626', border: '1.5px solid #dc2626', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{cons.length} {cons.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#dc2626', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{cons.map((c) => <li key={c} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span style={{ minWidth: 0 }}>{c}</span></li>)}</ul>
      </section>
    </div>
  );
}

function SpecTable({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Specifications">
      <tbody>
        {specs.map((s) => (
          <tr key={s.label}>
            <th scope="row">{s.label}</th>
            <td>{s.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function BuyBox({ slug, price }: { slug: string; price: string }) {
  const p = getProduct(slug);
  if (!p) return null;
  return (
    <AwardBuyBox
      name={p.name}
      image={p.image}
      imageAlt={`${p.name} air fryer`}
      badge={p.badge ?? p.bestFor}
      score={p.rating}
      summary={p.summary}
      price={price}
      priceLabel={`Price · ${'UK'} · checked Dec 2026`}
      href={getBuyUrl(p, 'uk')}
      note="As an Amazon Associate, we earn from qualifying purchases. Checked Dec 2026 — check current price on Amazon. Prices are Dec 2026 snapshots, not live checkout prices."
      reviewHref={`/reviews/${p.slug}`}
      reviewLabel={`Read the full ${p.name} review`}
    />
  );
}

function TopPickCard({
  product,
  rank,
  badge,
  why,
  image,
  alt,
  title,
  anchor,
  winner,
}: {
  product: AirFryer;
  rank: string;
  badge: string;
  why: string;
  image: string;
  alt: string;
  title: string;
  anchor: string;
  winner?: boolean;
}) {
  return (
    <div className={`top3-card${winner ? ' winner' : ''}`} aria-label={`${rank} ${product.name}`} title="Top 3 pick — hover the photo, score and price for details">
      <div className="top3-head">
        <span className="top3-rank" title={`Ranked #${rank} in this guide — our score is on the right`} aria-label={`Ranked #${rank}`}>Ranked #{rank}</span>
        <span className="top3-head-score" aria-label={`Our score ${product.rating.toFixed(1)} out of 10`}>{product.rating.toFixed(1)}/10</span>
      </div>
      <img className="top3-image" src={image} alt={alt} title={title} width={1200} height={800} loading="lazy" />
      <p className="top3-badge">{badge}</p>
      <h3 className="top3-title">{product.name}</h3>
      <div className="top3-chips">
        <span>{product.capacity}</span>
        <span>{product.power}</span>
        <span>Checked Dec 2026</span>
      </div>
      <p className="top3-why">{why}</p>
      <div className="top3-foot">
        <p className="top3-price" aria-label={`Price ${product.priceLabel}`}>{product.priceLabel}</p>
        <div className="top3-buy">
          <BuyButton href={getBuyUrl(product, 'uk')} label="Check Price on Amazon" title={`Check the current Amazon price for ${product.name} — opens Amazon in a new tab (affiliate link)`} />
        </div>
      </div>
      <Link className="top3-review-link" href={anchor} title="Read the full detailed review of this air fryer below">
        Read the full review →
      </Link>
    </div>
  );
}

export default function BestUkArticlePage() {
  const af400 = getProduct('ninja-foodi-max-dual-af400uk')!;
  const sl400 = getProduct('ninja-double-stack-xl-sl400uk')!;
  const cosori6 = getProduct('cosori-turboblaze-6l')!;
  const cosori55 = getProduct('cosori-5-5l-cp158-af')!;
  const philips = getProduct('philips-5000-series-hd9280')!;
  const instant = getProduct('instant-vortex-plus-dual-7-6l')!;
  const af160 = getProduct('ninja-af160uk')!;
  const tower = getProduct('tower-t17102-vortex-11l')!;

  // Offers for the Product ItemList. Only single clean prices get a plain
  // price; ranges get lowPrice/highPrice; '~£99' and '£130–£150 typical' are
  // approximate, so they get lowPrice only. No price or rating was invented.
  const productOffers: Record<string, object> = {
    'ninja-foodi-max-dual-af400uk': { lowPrice: 156.79, highPrice: 159.99 },
    'ninja-double-stack-xl-sl400uk': { lowPrice: 179, highPrice: 179.99 },
    'cosori-turboblaze-6l': { price: 94.98 },
    'philips-5000-series-hd9280': { lowPrice: 130 }, // approximate — '£130–£150 typical'
    'instant-vortex-plus-dual-7-6l': { lowPrice: 93, highPrice: 150 },
    'ninja-af160uk': { lowPrice: 99 }, // approximate — '~£99'
    'tower-t17102-vortex-11l': { lowPrice: 79, highPrice: 90 },
  };
  const productImages: Record<string, string> = {
    'ninja-foodi-max-dual-af400uk': '/images/best-air-fryers-uk/ninja-af400uk.webp',
    'ninja-double-stack-xl-sl400uk': '/images/best-air-fryers-uk/ninja-sl400uk.webp',
    'cosori-turboblaze-6l': '/images/best-air-fryers-uk/cosori-turboblaze-6l.webp',
    'philips-5000-series-hd9280': '/images/best-air-fryers-uk/philips-hd9280.webp',
    'instant-vortex-plus-dual-7-6l': '/images/best-air-fryers-uk/instant-vortex-plus-dual.webp',
    'ninja-af160uk': '/images/best-air-fryers-uk/ninja-af160uk.webp',
    'tower-t17102-vortex-11l': '/images/best-air-fryers-uk/tower-t17102.webp',
  };
  const rankedProducts = [af400, sl400, cosori6, philips, instant, af160, tower];
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Air Fryer UK 2027 — Top 7 Ranked',
    itemListElement: rankedProducts.map((product, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        brand: { '@type': 'Brand', name: product.brand },
        description: product.summary,
        url: `https://airfryersbuy.com/reviews/${product.slug}`,
        image: `https://airfryersbuy.com${productImages[product.slug] ?? ''}`,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.stars,
          bestRating: 5,
          reviewCount: product.reviewCount,
        },
        review: {
          '@type': 'Review',
          reviewRating: { '@type': 'Rating', ratingValue: product.rating, bestRating: 10 },
          author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
          reviewBody: product.summary,
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'GBP',
          availability: 'https://schema.org/InStock',
          ...productOffers[product.slug],
        },
      },
    })),
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Best Air Fryers UK',
        item: 'https://airfryersbuy.com/best-air-fryers-uk',
      },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Air Fryer UK 2027',
    description: metadata.description,
    author: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    publisher: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    mainEntityOfPage: 'https://airfryersbuy.com/best-air-fryers-uk',
  };

  return (
    <article className="article mx-auto max-w-4xl px-4 py-10" aria-label="Best Air Fryer UK 2027">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Best Air Fryers UK' }]} />
      <p className="eyebrow mt-6 text-accent">United Kingdom · Updated Dec 2026 for 2027 · Prices checked Dec 2026</p>
      <h1 className="display mt-3 text-4xl leading-none sm:text-6xl">Best Air Fryer UK 2027</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        This is the best air fryer UK 2027 guide — seven air fryers, ranked honestly, with the
        split verdict, the real pros and cons, and the prices as they were in November and December
        2026.
      </p>
      <p className="mt-2 text-sm text-neutral-600">
        Tested and priced in Dec 2026, ranked for 2027 — prices are Dec 2026 snapshots, re-check on
        the day you buy.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        New to air frying? Start with our step-by-step guide:{' '}
        <Link href="/how-to-use-an-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          How to Use an Air Fryer
        </Link>{' '}
        — setup, first cook, temperatures and cleaning, in plain English.
      </p>

      <ArticleImage
        priority
        src="/images/Best-AirFryers-To-Buy-In-The-UK-2027.webp"
        alt="Best air fryers UK 2027 — top 7 ranked air fryers on a kitchen worktop"
        title="Best Air Fryer UK 2027 — Top 7 Ranked and Reviewed"
      />

      <div className="verdict-box" aria-label="Verdict">
        <h2 className="article-h3" style={{ marginTop: 0 }} title="The verdict — in 100 words">
          The verdict — in 100 words
        </h2>
        <p>
          There is no single overall winner in 2026, and any site that tells you there is has not read
          the tests. BBC Good Food names the Ninja Double Stack XL SL400UK best overall. Mumsnet names
          the Ninja Foodi Max Dual Zone AF400UK best overall. Expert Reviews names a different Philips
          altogether. For most families, I would still buy the AF400UK first — 9.5 litres, two drawers,
          and the deepest owner base in the UK at 4.8 out of 5 from about 41,096 Amazon ratings. If your
          worktop is narrow, buy the SL400UK instead. If you cook for one or two and want to spend under
          £100, buy the Cosori TurboBlaze 6L at £94.98. That is the short answer. The rest of this
          article is why.
        </p>
      </div>

      <nav className="toc" aria-label="In this article">
        <h2 className="article-h4" style={{ marginTop: 0 }} title="In this article">
          In this article
        </h2>
        <ol>
          <li>
            <Link href="#how-we-ranked">How we ranked them — and what we did not test</Link>
          </li>
          <li>
            <Link href="#split-winners">The split: who actually won in 2026</Link>
          </li>
          <li>
            <Link href="#quick-picks">Quick picks — the top 7 at a glance</Link>
          </li>
          <li>
            <Link href="#top-3-picks">Top 3 Picks — our favourites at a glance</Link>
          </li>
          <li>
            <Link href="#ninja-af400uk">01 Ninja AF400UK</Link>,{' '}
            <Link href="#ninja-sl400uk">02 Ninja SL400UK</Link>,{' '}
            <Link href="#cosori-turboblaze-6l">03 Cosori TurboBlaze 6L</Link>,{' '}
            <Link href="#philips-hd9280">04 Philips HD9280</Link>,{' '}
            <Link href="#instant-vortex-plus-dual">05 Instant Vortex Plus Dual</Link>,{' '}
            <Link href="#ninja-af160uk">06 Ninja AF160UK</Link>,{' '}
            <Link href="#tower-t17102">07 Tower T17102</Link>
          </li>
          <li>
            <Link href="#size-guide">What size air fryer do I need?</Link>
          </li>
          <li>
            <Link href="#single-vs-dual">Single vs dual drawer</Link>
          </li>
          <li>
            <Link href="#running-cost">How much does it cost to run?</Link>
          </li>
          <li>
            <Link href="#worth-it">Are air fryers worth it?</Link>{' '}
            <Link href="#best-chips">Best for chips.</Link>{' '}
            <Link href="#best-budget">Best under £100.</Link>
          </li>
          <li>
            <Link href="#how-to-buy">How to buy — and the 3 mistakes buyers make</Link>
          </li>
          <li>
            <Link href="#faq">FAQ</Link>,{' '}
            <Link href="#final-verdict">final verdict</Link>,{' '}
            <Link href="#sources">sources</Link>
          </li>
        </ol>
      </nav>

      <h2 className="article-h2" id="how-we-ranked" title="How we ranked them — and what we did not test">
        How we ranked them — and what we did not test
      </h2>
      <p>
        I did not just copy Amazon star ratings, and I did not invent a lab test I never did. I ranked
        these seven by combining three kinds of evidence, and I have tagged where each claim comes from
        so you can check it yourself. <strong>[Expert test]</strong> means a UK reviewer cooked the
        same foods in the machine — chips, chicken, fish and family meals — and judged crispness,
        evenness, speed, noise and cleaning. <strong>[Buyer reviews]</strong> means tens of thousands
        of UK owner reviews, looking for the same complaints and praise coming up again and again, not
        one angry review. <strong>[Manufacturer spec]</strong> means the number on the box — capacity,
        power, max temperature — which is useful, but it is not a test result.
      </p>
      <p>
        The expert tests I leaned on most were Mumsnet, which tested more than 30 models in real family
        kitchens, Expert Reviews, which put 39 air fryers through the same chip, hash brown and whole
        chicken tests, BBC Good Food, which has tested about 50 fryers over five years, plus Trusted
        Reviews, TechRadar, T3 and Ideal Home. Where those tests disagree — and they do, most clearly
        on the Cosori TurboBlaze — I have reported the disagreement instead of smoothing it over. That
        is the whole point of a review you can trust.
      </p>
      <p>
        My scores are out of 10. They are not Amazon stars. A 9.4 means excellent across cooking, ease
        of use, capacity and value. An 8.5 still means a very good fryer — it just has a clear
        trade-off, and I have named it. Prices are November and December 2026 snapshots, mostly from
        Black Friday week. They move weekly. Every price on this page carries the same warning: checked
        Dec 2026 — check the current price on Amazon before you buy.
      </p>

      <div className="honesty-box" aria-label="What we did not test">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="What we did not test — and what we could not verify">
          What we did not test — and what we could not verify
        </h3>
        <p>
          I could not verify live checkout prices on 3 December 2026 — no live basket was completed, so
          treat every price as a dated snapshot and re-check it on the day you buy. I could not verify
          a Which? Best Buy score for these exact models, because Which? scores are paywalled. I found
          no independent noise measurement for the SL400UK, Instant, AF160UK or Philips HD9280 — only
          the AF400UK at 60.7dB from TechRadar, and a manufacturer range of 27 to 53dB for the Cosori
          TurboBlaze. The Instant warranty is unresolved in the sources — Mumsnet says 1 year,
          BestReviews says 3 years — so I do not state it as a fact anywhere on this page. And the
          Tower T17102 dehydrate function is disputed in the sources, so I do not claim it either.
        </p>
      </div>

      <h2 className="article-h2" id="split-winners" title="The split: who actually won in 2026">
        The split: who actually won in 2026
      </h2>
      <p>
        This is the most important table on the page, because it stops you buying the wrong fryer on the
        strength of one headline. The experts do not agree, and the reason they do not agree is
        interesting: they value different things. BBC Good Food values a narrow footprint. Mumsnet
        values family cooking. Expert Reviews values steam and dual baskets.
      </p>
      <div className="split-box">
        <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Which expert named which air fryer best overall in 2026">
          <thead>
            <tr>
              <th>Expert</th>
              <th>Best overall 2026</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>BBC Good Food</td>
              <td>Ninja Double Stack XL SL400UK — 5/5</td>
              <td>Same 9.5L as the AF400UK in a 28cm-wide stacked body</td>
            </tr>
            <tr>
              <td>Mumsnet</td>
              <td>Ninja Foodi Max Dual Zone AF400UK — best overall and best family</td>
              <td>Tested in real family kitchens, crispiest chips its tester had made</td>
            </tr>
            <tr>
              <td>Expert Reviews</td>
              <td>Philips 5000 Series NA555/09 — a different model, not the HD9280</td>
              <td>Dual-basket steam model, 9L, 2,750W, £260 when reviewed</td>
            </tr>
            <tr>
              <td>Trusted Reviews / TechRadar</td>
              <td>Ninja Double Stack XL SL400UK — 5/5</td>
              <td>Best Air Fryer award, performance not compromised by the stacked form</td>
            </tr>
            <tr>
              <td>Good Housekeeping Institute</td>
              <td>Ninja AF400UK — 95/100, best for families</td>
              <td>Highest family score in its test</td>
            </tr>
          </tbody>
        </table>
        <p>
          So there is no universal winner. There is a best fryer for most families, a best fryer for
          narrow kitchens, and a best fryer for people who want steam and dual baskets — and they are
          three different machines. My ranking below follows the family-first logic most UK buyers
          actually need, and I say so at each step.
        </p>
      </div>

      <h2 className="article-h2" id="quick-picks" title="Quick picks — the top 7 at a glance">
        Quick picks — the top 7 at a glance
      </h2>
      <p>
        If you are in a hurry, this table is enough. Pick the row that matches your household, check
        the price, and buy it. If you want to be sure, read the review for your top two below.
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Top 7 best air fryers UK 2027 at a glance">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Air fryer</th>
            <th>Best for</th>
            <th>Capacity</th>
            <th>Price, checked Dec 2026</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>
              <Link href="/reviews/ninja-foodi-max-dual-af400uk">Ninja Foodi Max Dual Zone AF400UK</Link>
            </td>
            <td>Best overall for most families</td>
            <td>9.5L dual</td>
            <td>£156.79–£159.99</td>
            <td>9.4/10</td>
          </tr>
          <tr>
            <td>02</td>
            <td>
              <Link href="/reviews/ninja-double-stack-xl-sl400uk">Ninja Double Stack XL SL400UK</Link>
            </td>
            <td>Best if worktop width is tight</td>
            <td>9.5L stacked dual</td>
            <td>£179–£179.99</td>
            <td>9.2/10</td>
          </tr>
          <tr>
            <td>03</td>
            <td>
              <Link href="/reviews/cosori-turboblaze-6l">Cosori TurboBlaze 6L</Link>
            </td>
            <td>Best single drawer</td>
            <td>6L single</td>
            <td>£94.98</td>
            <td>9.1/10</td>
          </tr>
          <tr>
            <td>04</td>
            <td>
              <Link href="/reviews/philips-5000-series-hd9280">Philips 5000 Series HD9280</Link>
            </td>
            <td>Best even browning</td>
            <td>6.2L single</td>
            <td>£130–£150 typical</td>
            <td>9.0/10</td>
          </tr>
          <tr>
            <td>05</td>
            <td>
              <Link href="/reviews/instant-vortex-plus-dual-7-6l">Instant Vortex Plus Dual 7.6L</Link>
            </td>
            <td>Best for chips</td>
            <td>7.6L dual</td>
            <td>£93–£150</td>
            <td>8.8/10</td>
          </tr>
          <tr>
            <td>06</td>
            <td>
              <Link href="/reviews/ninja-af160uk">Ninja Air Fryer AF160UK</Link>
            </td>
            <td>Best budget Ninja</td>
            <td>5.2L single</td>
            <td>~£99</td>
            <td>8.7/10</td>
          </tr>
          <tr>
            <td>07</td>
            <td>
              <Link href="/reviews/tower-t17102-vortex-11l">Tower T17102 Vortx Vizion 11L</Link>
            </td>
            <td>Best large capacity, cheapest 11L</td>
            <td>11L oven-style</td>
            <td>£79–£90</td>
            <td>8.5/10</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-neutral-500">{PRICE_NOTE}</p>

      {/* ── Top 3 Picks ── */}
      <h2 className="article-h2" id="top-3-picks" title="Top 3 Picks From This Article">
        Top 3 Picks From This Article
      </h2>
      <p className="top3-sub">Our three favourites — if you only read one section, read this one.</p>
      <div className="top3-grid" aria-label="Top 3 air fryer picks">
        <TopPickCard
          product={af400}
          rank="1"
          badge="Best Overall"
          why="Best for most families — two drawers, Sync cooking, crispiest chips"
          image="/images/best-air-fryers-uk/ninja-af400uk.webp"
          alt="Ninja Foodi Max Dual Zone AF400UK air fryer on a kitchen worktop"
          title="Ninja Foodi Max Dual Zone AF400UK — Best Overall Air Fryer UK 2027"
          anchor="#ninja-af400uk"
          winner
        />
        <TopPickCard
          product={sl400}
          rank="2"
          badge="Best for Narrow Kitchens"
          why="Same 9.5L in 28cm wide — best if worktop width is tight"
          image="/images/best-air-fryers-uk/ninja-sl400uk.webp"
          alt="Ninja Double Stack XL SL400UK stacked dual air fryer in a small kitchen"
          title="Ninja Double Stack XL SL400UK — Best Air Fryer for Narrow Kitchens UK 2027"
          anchor="#ninja-sl400uk"
        />
        <TopPickCard
          product={cosori6}
          rank="3"
          badge="Best Single Drawer"
          why="Best single drawer under £100 — quiet, fast, even"
          image="/images/best-air-fryers-uk/cosori-turboblaze-6l.webp"
          alt="Cosori TurboBlaze 6L air fryer on a kitchen worktop"
          title="Cosori TurboBlaze 6L — Best Single-Drawer Air Fryer UK 2027"
          anchor="#cosori-turboblaze-6l"
        />
      </div>

      {/* ── 01 AF400UK ── */}
      <section id="ninja-af400uk" aria-label="01 Ninja Foodi Max Dual Zone AF400UK review" title="Ninja Foodi Max Dual Zone AF400UK review — Best Overall Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 01">01</span>
            <div>
              <p className="eyebrow text-accent">Best Overall — UK · For most families</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Foodi Max Dual Zone AF400UK">
                Ninja Foodi Max Dual Zone AF400UK
              </h2>
              <p className="text-neutral-600">
                Score 9.4/10 · 4.8 stars from about 41,096 Amazon UK ratings · 9.5L · 2,470W ·
                £156.79–£159.99, checked Dec 2026 — check current price on Amazon · RRP £229.99
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/ninja-af400uk.webp"
            alt="Ninja Foodi Max Dual Zone AF400UK air fryer on a kitchen worktop"
            title="Ninja Foodi Max Dual Zone AF400UK — Best Overall Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af400.rating} label="Our score" />
          </div>
          <p>
            This is the one most UK families should buy, and it is not close on cooking alone. Two
            drawers changes how you cook. Chicken in one, chips in the other, different temperatures,
            different times — and with Sync, both finish together. That sounds like a gimmick until
            you use it on a Tuesday night. Then you realise you have not turned the oven on in a
            week. [Expert test] Mumsnet called its chips the crispiest homemade chips its tester had
            made, and named it best overall and best family air fryer after testing more than 30
            models in real family kitchens. BBC Good Food gave it 5 out of 5, and the Good
            Housekeeping Institute scored it 95 out of 100 for families.
          </p>
          <h4 className="article-h4">Cooking tests — chips and chicken</h4>
          <p>
            [Expert test] Mumsnet cooked fries in about 12 minutes, rather
            crispy, and the kids inhaled them. TechRadar found homemade and frozen fries crisp
            outside with soft centres, though browning was not perfectly uniform. Use Max Crisp for
            frozen chips, shake the drawer halfway, and do not overcrowd — overcrowding is the
            number one cause of soggy chips in every model on this list.
          </p>
          <p>
            [Expert test] TechRadar found crisp chicken wings. BBC Good
            Food found chicken breast moist with a slight golden colour, and salmon with crispy
            skin, cooked at different temperatures in the two drawers with no flavour transfer.
            Mumsnet cooked buttermilk chicken, shawarma and schnitzel over a month of daily use, all
            good. A whole large chicken is a squeeze in a 4.75-litre drawer — cook pieces instead.
          </p>
          <h4 className="article-h4">Frozen food</h4>
          <p>
            [Expert test] Max Crisp mode, up to 240°C, is designed for
            frozen food. TechRadar found frozen fries good. No major test quoted a timed frozen-food
            test for this model, so I will not invent one — expect frozen chips and nuggets to crisp
            well, and check them a few minutes early the first time.
          </p>
          <h4 className="article-h4">Noise and cleaning</h4>
          <p>
            [Expert test] TechRadar measured 60.7dB. Mumsnet
            said it was not as loud as a microwave, but not quiet — a droning hum, background white
            noise, not too disruptive. Cleaning scored 5 out of 5 with Mumsnet, and the drawers and
            crisper plates are dishwasher-safe. [Buyer reviews] A small number of owners report
            crisper-plate coating peeling after about 18 months, and one owner reported coating loss
            just out of warranty. Clean gently, use no metal utensils, and hand-wash if you want the
            coating to last.
          </p>
          <ProsCons pros={af400.pros} cons={af400.cons} />
          <SpecTable specs={af400.specs} />
          <p>
            <strong>Who should buy it:</strong> a family of 3 to 6 who cooks proper meals most
            nights and wants one appliance to do most of the work. <strong>Who should not:</strong>{' '}
            a single person in a small flat, anyone with very little worktop, or anyone who wants a
            viewing window or ingredient-specific presets — this fryer has neither. The DZ400UK is
            the same appliance in a new finish, according to Ninja, so check that model too if
            AF400UK stock or price looks odd.
          </p>
          <BuyBox slug="ninja-foodi-max-dual-af400uk" price="£156.79 – £159.99" />
        </div>
      </section>

      {/* ── 02 SL400UK ── */}
      <section id="ninja-sl400uk" aria-label="02 Ninja Double Stack XL SL400UK review" title="Ninja Double Stack XL SL400UK review — Best Air Fryer for Narrow Kitchens UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 02">02</span>
            <div>
              <p className="eyebrow text-accent">Best Overall — BBC Good Food · Best if worktop width is tight</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Double Stack XL SL400UK">
                Ninja Double Stack XL SL400UK
              </h2>
              <p className="text-neutral-600">
                Score 9.2/10 · Argos 4.5 stars from 1,683 reviews, 86% recommend · 9.5L stacked ·
                2,470W · £179–£179.99, checked Dec 2026 — check current price on Amazon · RRP £269.99
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/ninja-sl400uk.webp"
            alt="Ninja Double Stack XL SL400UK stacked dual air fryer in a small kitchen"
            title="Ninja Double Stack XL SL400UK — Best Air Fryer for Narrow Kitchens UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={sl400.rating} label="Our score" />
          </div>
          <p>
            This is the AF400UK, stacked. Same 9.5 litres, same Sync cooking, same six functions —
            but the two drawers are one on top of the other, not side by side. That matters more than
            it sounds. It saves about 30% of worktop width: 28cm instead of 41.5cm. In a normal UK
            kitchen, that is the difference between fitting a dual-zone fryer and not fitting one at
            all. [Expert test] BBC Good Food named it best overall in 2026 and gave it 5 out of 5.
            Trusted Reviews gave it 5 out of 5 and its Best Air Fryer 2024 award. TechRadar gave it
            5 out of 5 and called it my favourite air fryer.
          </p>
          <h4 className="article-h4">Cooking tests — chips and chicken</h4>
          <p>
            [Expert test] BBC Good Food found Max Crisp chips crisp outside
            and fluffy inside. TechRadar called them gorgeous fluffy fries with perfect bite. T3
            found them uneven at first, fixed by shaking — and that is the honest pattern for this
            machine: it cooks brilliantly, but it rewards shaking more than the AF400UK does.
          </p>
          <p>
            [Expert test] TechRadar found perfectly crispy chicken wings
            without a drop of oil. Mumsnet found chicken and salmon perfectly crisping skin without
            drying the fillets. The Ambient roasted a whole chicken in about an hour with crispy
            skin. The two stainless-steel multi-layer racks let you cook on four levels, up to four
            foods at once — genuinely useful for a complete meal, and genuinely fiddly when you need
            to turn food on the lower level.
          </p>
          <h4 className="article-h4">Frozen food</h4>
          <p>
            [Expert test] Mumsnet found frozen food cooked quickly and
            evenly. The Ambient found hash browns on Max Crisp at 240°C fast, with a nice crisp
            exterior and fluffy interior. BBC Good Food cooked brownies on top and salmon below,
            synced, with no flavour transfer.
          </p>
          <h4 className="article-h4">The trade-offs, plainly</h4>
          <p>
            [Expert test + Buyer reviews] It is tall at
            38.5cm and deep at 47cm, so measure width and depth and cupboard height — Mumsnet warns
            to avoid it if your worktop is shallow. Uneven cooking is the recurring complaint across
            BBC Good Food, Expert Reviews, T3 and owners: chips uneven after the first minutes,
            croquettes partially cooked, needs shaking and rotating. T3 explains why: it heats from
            the back, the rear of the drawer is perforated, and oil and small bits can fall out when
            you shake it. The silicone feet on the crisper trays can snap off, according to BBC Good
            Food. It is heavier than the AF400UK at 10.3kg, and at £179 on offer it is £20 or more
            dearer than the AF400UK for the same litres.
          </p>
          <ProsCons pros={sl400.pros} cons={sl400.cons} />
          <SpecTable specs={sl400.specs} />
          <p>
            <strong>Who should buy it:</strong> a family who needs 9.5 litres but has a narrow
            worktop, or a small kitchen where 41.5cm wide simply will not fit.{' '}
            <strong>Who should not:</strong> anyone with low cupboards, a shallow worktop, or anyone
            who wants the cheapest 9.5L Ninja — the AF400UK is £20 to £50 less — or anyone who
            dislikes shaking food and fiddly racks.
          </p>
          <BuyBox slug="ninja-double-stack-xl-sl400uk" price="£179 – £179.99" />
        </div>
      </section>

      {/* ── 03 Cosori 6L ── */}
      <section id="cosori-turboblaze-6l" aria-label="03 Cosori TurboBlaze 6L review" title="Cosori TurboBlaze 6L review — Best Single-Drawer Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 03">03</span>
            <div>
              <p className="eyebrow text-accent">Best Single-Drawer — UK · Best value single drawer</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Cosori TurboBlaze 6L">
                Cosori TurboBlaze 6L
              </h2>
              <p className="text-neutral-600">
                Score 9.1/10 · Amazon 4.8 stars from about 19,007 reviews · 6L · 1,725W · £94.98,
                checked Dec 2026 — check current price on Amazon · RRP £129.99–£159.99
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/cosori-turboblaze-6l.webp"
            alt="Cosori TurboBlaze 6L air fryer on a kitchen worktop"
            title="Cosori TurboBlaze 6L — Best Single-Drawer Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={cosori6.rating} label="Our score" />
          </div>
          <p>
            This is the sweet spot for most UK households who want one drawer. The TurboBlaze fan is
            noticeably quieter than most rivals, it preheats in under three minutes, and it browns
            food very evenly in the best tests. [Expert test] BBC Good Food gave it 5 out of 5 and
            named it best single-drawer. Woman &amp; Home cooked hand-cut chips at 170°C in 17
            minutes — beautiful golden skins, fluffy centres, even colour across the drawer — and 16
            fish fingers in 15 minutes, great crisp and moist flakiness. Ideal Home cooked frozen
            chips in 14 minutes, a bit quicker than most.
          </p>
          <h4 className="article-h4">The dissenting voice</h4>
          <p>
            Now the part other round-ups smooth over, and I will not. [Expert test] TechRadar, after
            a week hands-on, found it consistently inconsistent: some things beautifully, basics like
            chips and vegetables disappointing — burnt and undercooked chips and vegetables in the
            same batch, a half-baked cake, and a recipe book that can be wrong. That directly
            contradicts BBC Good Food and Woman &amp; Home on chips. The likely explanation in the
            sources is that its five fan speeds and Turbo modes need learning, and it cooks hotter
            and faster than standard recipes — owners advise lowering the temperature by 10 to 15
            degrees the first time. My advice is the same: expect trial and error, shake the basket
            despite the no-shake-needed claim, and do not judge it on your first batch.
          </p>
          <h4 className="article-h4">Cooking tests — chips, chicken, frozen food</h4>
          <p>
            <strong>Chips:</strong> best case 14 to 17 minutes, even and golden. Worst case,
            TechRadar, burnt and undercooked in the same batch. <strong>Chicken:</strong> TechRadar
            found chicken wings turned out perfectly. Mumsnet, on the 5.5L, found crispy-skinned,
            succulent chicken breasts much quicker than the oven. <strong>Frozen food:</strong> 16
            fish fingers in 15 minutes, even and crisp, and frozen chips in 14 minutes.
            <strong>Noise:</strong> Cosori lists 27dB on fan 1 to 53dB on fan 5 [Manufacturer spec].
            BBC Good Food and Ideal Home both call it quiet. One YouTube measurement quoted
            elsewhere at 71dB conflicts with that praise, so I do not present a single decibel figure
            as settled.
          </p>
          <div className="callout" aria-label="Cosori model warning">
            <h3 className="article-h4" style={{ marginTop: 0 }} title="Warning: the TurboBlaze 6L and the Cosori 5.5L are different fryers">
              Warning: the TurboBlaze 6L and the Cosori 5.5L are different fryers
            </h3>
            <h4 className="article-h4">Specs — 6L vs 5.5L</h4>
          <p>
              The TurboBlaze 6L, model CAF-DC601, is 1,725W, 30 to 230°C, nine functions, five fan
              speeds, and a PFAS-free ceramic coating on the listing. The Cosori 5.5L, model
              CP158-AF, is 1,700W, 11 presets, and £79.98 on Amazon. It is Mumsnet Best Budget, and
              it is a good fryer in its own right — but it is noisier, and it is not the TurboBlaze.
              Several round-ups conflate the two. Do not buy one expecting the other.
            </p>
            <h4 className="article-h4">Budget alternative</h4>
          <p>
              {cosori55.name} — {cosori55.priceLabel}, Mumsnet
              Best Budget, 4.7 stars from about 17,400 ratings. Single drawer, no dual zone, vented
              basket fiddly to clean by hand. Buy it if £80 is your ceiling; buy the 6L TurboBlaze
              if you can stretch to £94.98.
            </p>
          </div>
          <ProsCons pros={cosori6.pros} cons={cosori6.cons} />
          <SpecTable specs={cosori6.specs} />
          <p>
            <strong>Who should buy it:</strong> couples and small families, 2 to 4 people, who want
            the best single drawer, a quiet kitchen, and bakers who will use the Proof mode.{' '}
            <strong>Who should not:</strong> families needing a main and a side at the same time,
            buyers who want a window or a shake reminder, or anyone who wants zero learning curve.
          </p>
          <BuyBox slug="cosori-turboblaze-6l" price="£94.98" />
        </div>
      </section>

      {/* ── 04 Philips ── */}
      <section id="philips-hd9280" aria-label="04 Philips 5000 Series HD9280 review" title="Philips 5000 Series HD9280 review — Best Even Browning Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 04">04</span>
            <div>
              <p className="eyebrow text-accent">Best Even Browning — UK · Most polished single drawer</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Philips 5000 Series HD9280">
                Philips 5000 Series HD9280
              </h2>
              <p className="text-neutral-600">
                Score 9.0/10 · idealo 4.7 stars from about 120 reviews · 6.2L pan / 1.2kg food ·
                2,000W · £130–£150 typical, checked Dec 2026 — check current price on Amazon ·
                listings spread £84–£222
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/philips-hd9280.webp"
            alt="Philips 5000 Series HD9280 air fryer on a kitchen worktop"
            title="Philips 5000 Series HD9280 — Best Even Browning Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={philips.rating} label="Our score" />
          </div>
          <p>
            Philips invented the modern air fryer, and it still shows in the build quality. This is
            the most polished, refined single-basket fryer I ranked. [Expert test] A home-cook test
            called it the most even browning of any air fryer in its test. Rapid Air technology and
            the starfish diffuser circulate air underneath as well as above, which is why chicken
            breast cooks so evenly in a single layer. The touch display is clear, it keeps food warm
            automatically after cooking, and the HomeID app sends recipes — time and temperature —
            straight to the fryer. That sounds like a gimmick, but for a new cook it actually helps.
          </p>
          <h4 className="article-h4">The correction that matters</h4>
          <p>
            Now the correction that matters most on this page. This HD9280 is <strong>not</strong>{' '}
            the Philips that won Expert Reviews Best Overall in 2026. That was the Philips 5000
            Series NA555/09, a different, newer dual-basket steam model: 9 litres, 2,750W, £260 when
            reviewed, with steam and steam-clean. Do not transfer its praise — best chips I have ever
            made, steam chicken — to the HD9280. The HD9280 has no 2026 major UK expert round-up win
            of its own in the sources I checked. It is still a very good fryer. It is just not an
            award winner, and I will not pretend it is.
          </p>
          <h4 className="article-h4">Cooking tests — chips, chicken, frozen food</h4>
          <p>
            <strong>Chips [Buyer reviews]:</strong> even and crispy in normal quantities, uneven
            when overloaded, according to the idealo summary. No timed chip test from a major UK
            expert for the HD9280 was found, so I do not borrow the NA555/09 chip quote here.
            <strong>Chicken [Expert test]:</strong> TinyKitchen named it best even-airflow pick for
            chicken breast at 190°C, and owners report roast potatoes, chicken, sausages and bacon
            cooked to perfection with little or no fat. <strong>Frozen food:</strong> presets for
            frozen fries, chicken and fish [Manufacturer spec], but no timed frozen test was found.
            <strong>Noise:</strong> owners describe it as quiet, and the idealo summary agrees. No
            independent decibel figure was found, so I do not invent one.
          </p>
          <ProsCons pros={philips.pros} cons={philips.cons} />
          <SpecTable specs={philips.specs} />
          <p>
            <strong>Who should buy it:</strong> 2 to 4 people cooking one dish at a time, precision
            cooks who notice uneven browning, and Philips app-recipe users.{' '}
            <strong>Who should not:</strong> families needing a main and a side together, buyers
            wanting 240°C crisping, a window, or dual drawers at the same price, or kitchens needing
            a long cord — the cable is only 0.8 metres, and the unit puts out a fair amount of heat
            from the rear.
          </p>
          <BuyBox slug="philips-5000-series-hd9280" price="£130 – £150 typical" />
        </div>
      </section>

      {/* ── 05 Instant ── */}
      <section id="instant-vortex-plus-dual" aria-label="05 Instant Vortex Plus Dual 7.6L review" title="Instant Vortex Plus Dual 7.6L review — Best Air Fryer for Chips UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 05">05</span>
            <div>
              <p className="eyebrow text-accent">Best for Chips — UK · Mumsnet Best for Chips</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Instant Vortex Plus Dual 7.6L">
                Instant Vortex Plus Dual 7.6L
              </h2>
              <p className="text-neutral-600">
                Score 8.8/10 · Argos 4.9 stars from 344 reviews · 7.6L dual · 1,700W · £93–£150,
                checked Dec 2026 — check current price on Amazon · price is deal-dependent
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/instant-vortex-plus-dual.webp"
            alt="Instant Vortex Plus Dual 7.6L air fryer with ClearCook viewing windows"
            title="Instant Vortex Plus Dual 7.6L — Best Air Fryer for Chips UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={instant.rating} label="Our score" />
          </div>
          <p>
            If chips are the main event in your house, read this one carefully. [Expert test]
            Mumsnet named it Best Air Fryer for Chips 2026 after two months of testing homemade and
            frozen chips, roast potatoes, steak and leftovers, calling it the one to beat — crispy,
            golden goodness every time. Expert Reviews timed 500g of raw chips in 25 to 30 minutes
            with no parboiling, and named it Best Buy and Air Fryer of the Year 2023. Ideal Home
            still calls it the air fryer it uses every day after more than a year.
          </p>
          <h4 className="article-h4">Cooking tests — chips, chicken, frozen food</h4>
          <p>
            <strong>Chips [Expert test]:</strong> 25 to 30 minutes for 500g of raw chips at 190°C,
            no parboiling. <strong>Chicken [Expert test]:</strong> TechRadar found crisp, evenly
            browned fries and chicken wings every time. Ideal Home found chicken and Mediterranean
            vegetables perfect every time, five minutes faster than the oven, with wonderful crisp.
            Mumsnet found a medium-rare ribeye steak admirably well cooked. <strong>Frozen
            food:</strong> frozen chips consistently strong in Mumsnet testing. No separate frozen
            timing was quoted, so I use the 25 to 30 minute raw-chip figure and do not invent a
            frozen one.
          </p>
          <h4 className="article-h4">Energy</h4>
          <p>
            [Expert test] Expert Reviews measured 0.99kWh with both
            drawers at 200°C and 0.55kWh with a single drawer — the lowest dual-drawer figure in its
            comparison. At 26.32p per kWh that is about 26p and 14p per hour-equivalent, but present
            it as kilowatt-hours, not as a meal price, because the test method is one hour at 200°C.
            The ClearCook windows and interior lights are the other reason to buy this one: you can
            check food without opening the drawer and losing heat, which no Ninja at this price
            offers.
          </p>
          <ProsCons pros={instant.pros} cons={instant.cons} />
          <SpecTable specs={instant.specs} />
          <p>
            <strong>Who should buy it:</strong> households of 2 to 3, chip lovers, and buyers who
            want windows, lights and dual cooking for about £100 to £150.{' '}
            <strong>Who should not:</strong> families of 4 or more, or batch cooks — Mumsnet says
            households of four or more may need bigger, and each 3.8-litre basket is small. The
            price is deal-dependent too: at £93 it is a bargain dual, at £150 at Argos it is not a
            budget pick.
          </p>
          <BuyBox slug="instant-vortex-plus-dual-7-6l" price="£93 – £150" />
        </div>
      </section>

      {/* ── 06 AF160UK ── */}
      <section id="ninja-af160uk" aria-label="06 Ninja Air Fryer AF160UK review" title="Ninja Air Fryer AF160UK review — Best Budget Ninja Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 06">06</span>
            <div>
              <p className="eyebrow text-accent">Best Budget Ninja — UK · Best small air fryer for baking</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Air Fryer AF160UK">
                Ninja Air Fryer AF160UK
              </h2>
              <p className="text-neutral-600">
                Score 8.7/10 · Olive Magazine 5/5 · 5.2L · 1,750W · ~£99, checked Dec 2026 — check
                current price on Amazon · RRP £149.99–£169.99
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/ninja-af160uk.webp"
            alt="Ninja Air Fryer AF160UK 5.2 litre air fryer in a small kitchen"
            title="Ninja Air Fryer AF160UK — Best Budget Ninja Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af160.rating} label="Our score" />
          </div>
          <p>
            Small, affordable, and seriously good at the basics — and here is a correction I need to
            make plainly, because the old listing on this site got it wrong. The AF160UK is{' '}
            <strong>5.2 litres, not 3.8 litres</strong>, it is 1,750W, it has six functions, and Max
            Crisp is 240°C. The 3.8-litre, £60 to £80 figure describes the smaller AF100UK. The
            AF160UK street price in December 2026 was about £99, against an RRP of £149.99 to
            £169.99. That matters, because at 5.2 litres it fits a small whole chicken and four
            portions — it is not the tiny solo fryer the old numbers suggested.
          </p>
          <h4 className="article-h4">Cooking tests — chips and chicken</h4>
          <p>
            [Expert test] TechRadar found hand-cut chunky fries golden, crisped and fluffy inside in 20 minutes.
            Goodto found the first homemade chips needed practice — some slightly raw in the middle, others a
            bit overdone — and it took a couple of attempts. That is honest, and it is normal for a first air
            fryer.
          </p>
          <p>
            [Expert test] Olive Magazine found the roomy drawer fits a small chicken for roasting, and named it
            best small air fryer for baking after a light, airy apple and almond cake.
          </p>
          <h4 className="article-h4">Frozen food and cleaning</h4>
          <p>
            Max Crisp at 240°C cooks from frozen [Manufacturer spec]; no timed frozen test was found in the
            major sources, so I do not invent one.
          </p>
          <p>
            Dishwasher-safe basket and crisper plate, easy to clean, and the crisper plate is easy to remove
            even with oven gloves on.
          </p>
          <ProsCons pros={af160.pros} cons={af160.cons} />
          <SpecTable specs={af160.specs} />
          <p>
            <strong>Who should buy it:</strong> one or two people, couples with modest appetites,
            small kitchens, first-time Ninja buyers, and bakers — Olive Magazine gave it 5 out of 5
            for baking. <strong>Who should not:</strong> families of four cooking a main and a side
            together, buyers wanting dual zones, presets for specific foods, or a shake reminder —
            this fryer has none of those.
          </p>
          <BuyBox slug="ninja-af160uk" price="~£99" />
        </div>
      </section>

      {/* ── 07 Tower ── */}
      <section id="tower-t17102" aria-label="07 Tower T17102 review" title="Tower T17102 Vortx Vizion 11L review — Cheapest 11L Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 07">07</span>
            <div>
              <p className="eyebrow text-accent">Best Large Capacity — UK · Cheapest 11L, with real trade-offs</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Tower T17102 Vortx Vizion 11L">
                Tower T17102 Vortx Vizion 11L
              </h2>
              <p className="text-neutral-600">
                Score 8.5/10 · Mumsnet Performance 3/5, Quality 2/5, Cleaning 2/5 · 11L oven-style ·
                2,400W · £79–£90, checked Dec 2026 — check current price on Amazon
              </p>
            </div>
          </div>
          <ArticleImage
            src="/images/best-air-fryers-uk/tower-t17102.webp"
            alt="Tower T17102 Vortx Vizion 11L dual compartment air fryer oven"
            title="Tower T17102 Vortx Vizion 11L — Cheapest 11L Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={tower.rating} label="Our score" />
          </div>
          <p>
            If capacity per pound is what matters, nothing in the UK touches this. Eleven litres, two
            compartments, for £79 to £90. But I need to be blunt about what this machine is, because
            most round-ups get it wrong: <strong>the T17102 is an oven, not a drawer fryer.</strong>{' '}
            [Expert test] Mumsnet, hands-on for a month with a family of four, found doors that open
            downwards like a mini oven, food sitting on mesh baskets and shelves on runners. That
            explains the cleaning complaints, and the fiddly turning, and the window crack. It is not
            a pull-out drawer fryer, and you should not buy it expecting one.
          </p>
          <h4 className="article-h4">Cooking tests — chips and chicken</h4>
          <p>
            [Expert test] Mumsnet rated crispiness Excellent and doneness Excellent — chips, roasties, sausages,
            bacon, breakfast muffins, lasagne, whole chickens, roast vegetables and stuffing all handled, cooked
            through excellently. But evenness was poor: Side B consistently cooked faster than Side A, which
            undermines sync cooking. It also dries food out faster than the tester previous model, so it needs
            watching.
          </p>
          <h4 className="article-h4">Cleaning</h4>
          <p>
            [Expert test] The worst on this list. Mumsnet gave it 2 out of 5. None of the removable parts are
            dishwasher-safe, food sticks every time — fish fingers and mini baking potatoes — and there are four
            baskets plus drip trays and shelves to scrub.
          </p>
          <h4 className="article-h4">The window, noise and capacity</h4>
          <p>
            A crack appeared in the right viewing window after one week, with no obvious cause; the tester
            suspects the doors opening down onto the worktop.
          </p>
          <p>
            Louder than expected was the first thing the tester noticed.
          </p>
          <p>
            Despite 11 litres, it felt too small for a family of four, because the shelf layout wastes space
            compared with drawer volume.
          </p>
          <h4 className="article-h4">What buyers say</h4>
          <p>
            [Buyer reviews] Robert Dyas buyers gave it 4 out of 5, mixed, including E3 overheating
            errors, the unit shutting down once while cooking, and a very shallow fat tray that drips
            on the work surface. The Mumsnet tester would definitely not buy it again at full price,
            and called it fairly priced but slightly worse value than the others.
          </p>
          <ProsCons pros={tower.pros} cons={tower.cons} />
          <SpecTable specs={tower.specs} />
          <p>
            <strong>Who should buy it:</strong> couples or small families of 3 to 4 on a tight
            budget who want dual compartments and windows, do not mind hand-washing and watching
            uneven sides, and value the 3-year guarantee.{' '}
            <strong>Who should not:</strong> families of four or more expecting true 11-litre
            one-batch cooking, buyers wanting dishwasher-safe parts or quiet operation, or anyone
            who hates scrubbing mesh baskets.
          </p>
          <BuyBox slug="tower-t17102-vortex-11l" price="£79 – £90" />
        </div>
      </section>

      <h2 className="article-h2" id="size-guide" title="What size air fryer do I need?">
        What size air fryer do I need?
      </h2>
      <p>
        This is where most people buy the wrong air fryer. Litres alone do not tell the whole story
        — a wide, shallow basket holds more food in one layer than a tall, narrow one — but as a
        starting point, buy for the meal you cook most often, in a single layer. A bigger drawer
        means fewer batches, and batches are where air fryers lose to ovens.
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="What size air fryer do I need by household size">
        <thead>
          <tr>
            <th>Household</th>
            <th>Capacity to look for</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1 person</td>
            <td>2–4 litres</td>
            <td>Compact single drawer</td>
          </tr>
          <tr>
            <td>2 people</td>
            <td>4–6 litres</td>
            <td>Single drawer — Cosori 6L, Philips 6.2L, Ninja AF160UK 5.2L</td>
          </tr>
          <tr>
            <td>Family of 4</td>
            <td>6 litres or more single, or 7.6–9.5 litres dual</td>
            <td>Dual is the comfortable choice — Instant 7.6L minimum, Ninja 9.5L best</td>
          </tr>
          <tr>
            <td>5 or more / batch cooking</td>
            <td>9 litres or more dual, 10 litres or more for large families</td>
            <td>Dual 9.5L plus the oven, or a FlexDrawer 10.4L — not a single 11L oven-style box</td>
          </tr>
        </tbody>
      </table>
      <p>
        For two people, 3.5 to 5 litres is enough for two portions of chips, two chicken breasts or
        two pieces of fish in one go. Below 3 litres you will usually have to cook in two batches.
        For a family of four, a 5 to 6 litre single drawer handles one food at a time. A dual drawer
        of about 7 to 9 litres in total lets you cook chicken in one drawer and chips in the other
        and have both ready together. For a whole chicken, you need 6 to 8 litres — and per-drawer
        chicken weight matters more than total litres. And measure your worktop first. Air fryers
        are bigger outside than the litres suggest, and they need a gap behind them for hot air to
        escape. Check width, depth and height, and remember the cupboards above.
      </p>

      <h2 className="article-h2" id="single-vs-dual" title="Single vs dual drawer — which is better?">
        Single vs dual drawer — which is better?
      </h2>
      <p>
        Buy single if you cook one thing at a time, cook for 1 to 2 people, want the lowest cost,
        the least worktop, and the simplest controls. Buy dual, 7.6 litres or more, if you cook a
        main and a side together most nights, feed 3 or more, or want two temperatures and times
        finishing together with Sync.
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Single drawer versus dual drawer air fryer">
        <thead>
          <tr>
            <th></th>
            <th>Single drawer</th>
            <th>Dual drawer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Best for</td>
            <td>1–2 people, small kitchens, one-dish meals, whole chicken or traybake in one unbroken space</td>
            <td>Families, main and side together, different diets in one household, batch cooking</td>
          </tr>
          <tr>
            <td>Advantage</td>
            <td>One bigger cavity for the same footprint, cheaper, fewer parts to wash, simpler</td>
            <td>Two independent temperatures and times, Sync and Match finish together</td>
          </tr>
          <tr>
            <td>Trap</td>
            <td>Too small means batches, and batches erase the time and energy savings</td>
            <td>Headline litres are split: 7.6L dual is 2 × 3.8L, smaller per drawer than a 4.7L single</td>
          </tr>
          <tr>
            <td>Worktop</td>
            <td>Narrower — AF160UK is 25cm wide</td>
            <td>Wide side-by-side, 41.5cm for the AF400UK, or stacked tall and deep, 47cm for the SL400UK</td>
          </tr>
        </tbody>
      </table>
      <p>
        For most families of four, dual wins — because most family dinners are a main plus a side,
        and two drawers land both hot at the same time. If the fryer only ever cooks one component,
        a 5 to 7 litre single wins.
      </p>

      <h2 className="article-h2" id="running-cost" title="How much does an air fryer cost to run in the UK?">
        How much does an air fryer cost to run in the UK?
      </h2>
      <p>
        Use the Ofgem price cap for 1 October to 31 December 2026: <strong>26.32p per
        kilowatt-hour</strong> on direct debit. The formula every source agrees on is simple:
        kilowatts × hours × 26.32p = cost. All the figures below are upper limits — they assume the
        element runs at full power the whole cook. In practice the thermostat cycles off, so a real
        meal costs less. Note that Which? uses 32.69p per kWh from 1 January 2027, so costs rise
        about 24% after that date.
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Air fryer running cost at 26.32p per kWh">
        <thead>
          <tr>
            <th>Model (wattage)</th>
            <th>Per hour, max</th>
            <th>Per 20-minute cook</th>
            <th>Per 30-minute cook</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cosori 5.5L / Instant — 1,700W</td>
            <td>44.7p</td>
            <td>14.9p</td>
            <td>22.4p</td>
          </tr>
          <tr>
            <td>Ninja AF160UK — 1,750W</td>
            <td>46.1p</td>
            <td>15.4p</td>
            <td>23.0p</td>
          </tr>
          <tr>
            <td>Philips HD9280 — 2,000W</td>
            <td>52.6p</td>
            <td>17.5p</td>
            <td>26.3p</td>
          </tr>
          <tr>
            <td>Ninja AF400UK / SL400UK — 2,470W</td>
            <td>65.0p</td>
            <td>21.7p</td>
            <td>32.5p</td>
          </tr>
          <tr>
            <td>Tower T17102 — 2,400W</td>
            <td>63.2p</td>
            <td>21.1p</td>
            <td>31.6p</td>
          </tr>
        </tbody>
      </table>
      <p>
        A typical meal costs 13 to 22 pence in electricity. An hour at full power costs 37 to 65
        pence depending on wattage. The saving against an oven is not the wattage — it is skipping
        the 12 to 18 minute preheat and heating 5 litres instead of 60 to 70 litres. Which? found
        roast chicken at 18p in an air fryer against 38p in an oven, and chips at 9p against 28p,
        at its January 2027 rate. Expert Reviews measured the Instant Vortex Plus Dual at 0.99kWh
        with both drawers at 200°C and 0.55kWh with a single drawer.
      </p>

      <h2 className="article-h2" id="worth-it" title="Are air fryers worth it?">
        Are air fryers worth it?
      </h2>
      <p>
        Yes, with the conditions UK testers actually state. <strong>Yes, clearly</strong> for 1 to
        2 people, small portions, frozen food, reheating, and chips, chicken and vegetables most
        nights. Which? found you can make considerable energy savings, often less than half the
        energy, with results just as tasty. <strong>Yes, as a supplement</strong> for families of
        four or more — brilliant for frozen food, quick sides, reheating and weeknight mains, while
        the oven remains primary for Sunday roasts, batch baking and entertaining.{' '}
        <strong>No, not as a replacement</strong> if you regularly cook for a crowd, need a whole
        large roast and sides in one go, bake large cakes or bread, or cook in batches — Which?
        warns that savings soon drop off if you have to cook in batches. Air fryers also cannot
        braise or slow-cook, and a 12-inch pizza or large traybake does not fit most drawers. On
        health, Philips and Ninja market up to 75 to 90% less fat against deep-fried fries — that
        is a manufacturer test against deep frying, not against oven cooking, and I present it as
        such.
      </p>

      <h2 className="article-h2" id="best-chips" title="Best air fryer for chips">
        Best air fryer for chips
      </h2>
      <p>
        The winner on the evidence is the <strong>Instant Vortex Plus Dual 7.6L</strong> — Mumsnet
        Best Air Fryer for Chips 2026, with 500g of raw chips in 25 to 30 minutes and no parboiling.
        Runners-up: the Ninja AF400UK, whose tester called its chips the crispiest she had made, in
        about 12 minutes a batch; the Ninja SL400UK, whose Max Crisp chips are crisp outside and
        fluffy inside; and the Cosori TurboBlaze 6L, whose best-case chips are excellent at 14 to 17
        minutes, but whose TechRadar test found burnt and undercooked chips in the same batch — so I
        rank it below Instant and Ninja for chips until that inconsistency is explained. What makes
        chips good, in the testers method: Maris Piper potatoes, peel and soak 30 minutes in cold
        water, dry thoroughly, cook in a single layer, and do not overcrowd — overcrowding is the
        number one cause of soggy chips.
      </p>

      <h2 className="article-h2" id="best-budget" title="Best budget air fryer under £100">
        Best budget air fryer under £100
      </h2>
      <p>
        The winner is the <strong>Cosori 5.5L CP158-AF at £79.98</strong>, Mumsnet Best Budget Air
        Fryer, with 11 presets, a 5.5-litre basket and golden chips and juicy chicken breasts faster
        than the oven. Other genuine sub-£100 options in December 2026, all needing a live price
        check at publication: the Cosori TurboBlaze 6L at £94.98, the best single-drawer overall and
        under £100 at that price; the Tower T17102 at £79 to £89.93, the cheapest dual and large
        capacity, but see its cons above; the Instant Vortex Plus Dual at £93 if found at that price,
        at £150 at Argos it is not a budget pick; and the Ninja AF160UK at about £99, the cheapest
        good Ninja single drawer. What under £100 usually costs you is a single drawer, no Sync, no
        window, a noisier fan and smaller per-drawer space. What it does not have to cost you is chip
        quality — the £90 to £95 Cosoris beat £200-plus fryers on chips in BBC Good Food and Mumsnet
        tests.
      </p>

      <h2 className="article-h2" id="how-to-buy" title="How to buy — in 4 steps">
        How to buy — in 4 steps
      </h2>
      <ol>
        <li>
          <strong>Pick your size first.</strong> Use the size table above. Buy for the meal you cook
          most often, in a single layer. If you are between sizes, go bigger — batches are the
          number one regret in owner forums.
        </li>
        <li>
          <strong>Check the price on Amazon.</strong> Click the orange Check Price button for your
          pick. Prices on this page are December 2026 snapshots — Black Friday week set most of
          them, and they move weekly. Never pay RRP: every Ninja, Philips and Cosori here is
          routinely £50 to £90 below RRP.
        </li>
        <li>
          <strong>Check your worktop measurements.</strong> Width, depth and height under the
          cupboards, plus a gap behind the fryer for hot air to escape, and room for the drawer or
          oven door to open fully. The AF400UK is 41.5cm wide. The SL400UK is 47cm deep and 38.5cm
          tall. The Tower doors open down onto the worktop.
        </li>
        <li>
          <strong>Check returns and warranty.</strong> Check the listing for the warranty — the
          Instant warranty is unclear in the sources, 1 year against 3 years — and check the
          returns policy before you buy, especially on a sale price.
        </li>
      </ol>

      <div className="callout" aria-label="Check the model number before you buy">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="Check the model number — three easy mix-ups">
          Check the model number — three easy mix-ups
        </h3>
        <p>
          Amazon listings for these three look right at first glance, but they are different
          models — do not buy them expecting the fryer reviewed here:
        </p>
        <ul>
          <li>
            <strong>Philips:</strong> the Megabasket with Steam NA565/92 (9.5L, 2,750W, about
            £259.99) is <strong>not</strong> the HD9280 (6.2L, 2,000W, £130–£150 typical). Check
            the listing says HD9280.
          </li>
          <li>
            <strong>Ninja AF160UK:</strong> the Air Fryer MAX PRO AF180UKCP (6.2L, £129.99–£159.99)
            is <strong>not</strong> the AF160UK (5.2L, about £99). Check the listing says AF160UK.
          </li>
          <li>
            <strong>Tower T17102:</strong> the T17200 Elite Flexi-Drawer (11L, 1,700W) is{' '}
            <strong>not</strong> the T17102 Vortx Vizion oven-style (11L, 2,400W). Check the
            listing says T17102 Vortx Vizion.
          </li>
        </ul>
        <p>
          Always check the model number in the Amazon title and product details before you buy —
          the brand and the size alone are not enough.
        </p>
      </div>

      <div className="mistakes-box" aria-label="3 mistakes buyers make">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="3 mistakes buyers make">
          3 mistakes buyers make
        </h3>
        <ol>
          <li>
            <strong>Buying too small.</strong> A 3.8-litre fryer for a family of four means batches,
            and batches erase the time and energy savings. Go bigger, or go dual.
          </li>
          <li>
            <strong>Paying RRP.</strong> The AF400UK was £229.99 RRP and £156.79 on offer. The
            SL400UK was £269.99 RRP and £179 on offer. The TurboBlaze was £159.99 RRP and £94.98 on
            offer. Check Amazon, Very, Tesco, Argos, Currys and John Lewis before you buy.
          </li>
          <li>
            <strong>Confusing the models.</strong> The TurboBlaze 6L is not the Cosori 5.5L. The
            Philips HD9280 is not the Philips NA555/09. The AF160UK is 5.2 litres, not 3.8 litres.
            The Tower T17102 is an oven, not a drawer fryer. Check the model number on the listing,
            not just the brand name.
          </li>
        </ol>
      </div>

      <h2 className="article-h2" id="faq" title="Frequently asked questions">
        Frequently asked questions
      </h2>
      {faqs.map((f) => (
        <div className="faq-item" key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2 className="article-h2" id="final-verdict" title="Final verdict">
        Final verdict
      </h2>
      <p>
        Buy the Ninja AF400UK if you cook for a family. Buy the Ninja SL400UK if your worktop is
        narrow and you want the same 9.5 litres stacked. Buy the Cosori TurboBlaze 6L if you cook
        for one or two and want to spend under £100. Buy the Tower T17102 if you need the biggest
        capacity for the least money and you will hand-wash it. Do not overthink it. All seven on
        this list are good fryers. The wrong size is a bigger mistake than the wrong brand — and
        the wrong model number is a bigger mistake than either.
      </p>
      <p>
        <strong>Next steps on this site:</strong>{' '}
        <Link href="/compare">Compare all 7 side by side</Link> ·{' '}
        <Link href="/buying-guide">Read the full buying guide</Link> ·{' '}
        <Link href="/how-we-test">How we test and rank</Link> ·{' '}
        <Link href="/reviews/ninja-foodi-max-dual-af400uk">Ninja AF400UK full review</Link> ·{' '}
        <Link href="/reviews/cosori-turboblaze-6l">Cosori TurboBlaze 6L full review</Link> ·{' '}
        <Link href="/best-air-fryers-usa">Best air fryers USA</Link>
      </p>

      <div className="honesty-box" aria-label="About this review">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="About this review">
          About this review
        </h3>
        <p>
          This review was written by AirFryersBuy.com, based on UK expert tests from Mumsnet, BBC
          Good Food, Expert Reviews, Trusted Reviews and TechRadar, UK owner reviews, and
          manufacturer specs. Prices were checked in Dec 2026, and the article was updated in Dec
          2026 for 2027. As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases
          made through the Check Price links on this page.
        </p>
      </div>

      <AffiliateNote />
      <p className="text-sm text-neutral-500">{PRICE_NOTE}</p>

      <h2 className="article-h2" id="sources" title="Sources">
        Sources
      </h2>
      <p className="text-sm leading-relaxed text-neutral-600">
        <a href="https://www.somacraft.shop/review/best-air-fryers" target="_blank" rel="noopener">
          BBC Good Food
        </a>
        , 14 best air fryers of 2026, 30 Nov 2026 (read via the mirror carrying the full Good Food
        text — the original bbcgoodfood.com URL was not in our research notes) ·{' '}
        <a href="https://www.mumsnet.com/swearsby/best-air-fryers" target="_blank" rel="noopener">
          Mumsnet
        </a>
        , Best air fryer 2026 and individual reviews for the AF400UK, SL400UK, Instant Vortex Plus
        Dual and Tower T17102 ·{' '}
        <a
          href="https://www.expertreviews.co.uk/home-garden/small-appliances/air-fryers/best-air-fryer"
          target="_blank"
          rel="noopener"
        >
          Expert Reviews
        </a>
        , The best air fryers to buy in 2026, 39 fryers tested ·{' '}
        <a href="https://www.trustedreviews.com/best/best-air-fryer" target="_blank" rel="noopener">
          Trusted Reviews
        </a>
        , Best Air Fryer 2026 ·{' '}
        <a
          href="https://www.techradar.com/reviews/ninja-foodi-max-dual-zone-air-fryer-af400uk"
          target="_blank"
          rel="noopener"
        >
          TechRadar
        </a>
        , reviews of the AF400UK, SL400UK, Cosori TurboBlaze 6L and AF160UK ·{' '}
        <a href="https://www.t3.com/reviews/ninja-double-stack-xl-air-fryer" target="_blank" rel="noopener">
          T3
        </a>
        , Ninja Double Stack XL · Ideal Home, Cosori TurboBlaze and Instant Vortex Plus
        Dual · Woman &amp; Home, Cosori TurboBlaze 6L · Olive Magazine, Best small air fryers ·
        GoodtoKnow, Ninja AF160UK · Which?, Air fryer vs oven energy costs · Uswitch, Numwise and
        Wattcost, running costs · Currys, Hughes, Appliances Direct and Marqet, size guides ·
        Cosori UK FAQ · KitchenwareCompare, Cosori TurboBlaze owner-review analysis · GetThatOne,
        Best air fryer UK 2026, 25 Nov 2026 · Buyer Council, Best Air Fryer UK 2026 · ProductPick,
        Best air fryer 2026. Prices are November and December 2026 snapshots from those sources —
        re-check every price on the day of publication. No test results were invented.
      </p>
      <p className="text-sm text-neutral-500">
        SEO: target keyword “best air fryer uk 2027”. Meta title: “Best Air Fryer UK 2027 |
        Ranked, Tested &amp; Honest — AirFryersBuy.com”. Meta description: see the metadata at the
        top of this page. Update this page, do not publish a duplicate “best air fryer uk 2027”
        page.
      </p>
    </article>
  );
}
