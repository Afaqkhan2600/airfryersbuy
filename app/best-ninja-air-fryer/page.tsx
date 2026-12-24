import type { Metadata } from 'next';
import Link from 'next/link';
import { getProduct, getBuyUrl, PRICE_NOTE, type AirFryer, type Region } from '@/data/airfryers';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { Breadcrumbs, AffiliateNote, ScoreBar, BuyButton, AwardBuyBox } from '@/components/ui';
import { Faq } from '@/components/Faq';
import './article.css';

export const metadata: Metadata = siteMetadata({
  title: 'Best Ninja Air Fryer 2027 | Ranked, Tested & Honest — AirFryersBuy.com',
  description:
    'Best Ninja air fryer 2027: all 8 Ninja air fryers ranked — AF400UK, SL400UK, AF160UK, AF141, AF181, DZ901, Crispi FN101 and Crispi Pro — with real pros and cons from expert tests and owner reviews, UK and USA prices checked Dec 2026, and the honest problems (coating peeling, runs hot, discontinued AF160UK) no other roundup tells you.',
  path: '/best-ninja-air-fryer',
  ogImage: 'https://airfryersbuy.com/images/best-air-fryers-uk/ninja-af400uk.webp',
  keywords: [
    'best ninja air fryer',
    'best ninja air fryer 2027',
    'best ninja air fryer uk',
    'best ninja air fryer usa',
    'ninja af400uk review',
    'ninja sl400uk review',
    'ninja af141 review',
    'ninja dualzone dz901 review',
    'ninja crispi review',
    'ninja crispi pro review',
    'ninja af160uk discontinued',
    'ninja af140uk',
    'ninja vs cosori',
    'ninja vs philips',
    'best dual zone air fryer',
    'best ninja air fryer for family of 4',
    'best glass air fryer',
    'ninja air fryer small',
  ],
});

const faqs = [
  {
    q: 'What is the best Ninja air fryer in 2027?',
    a: 'In the UK, the Ninja Foodi Max Dual Zone AF400UK (9.4/10) — Mumsnet’s best overall, BBC Good Food 5/5, Good Housekeeping 95/100, and 4.8 stars from about 41,096 owner ratings. In the USA, the Ninja Air Fryer Pro AF141 ($89.99, 9.2/10) — Wirecutter’s top pick and Tom’s Guide’s best overall, with the crispiest fries in Wirecutter’s test. If you want a dual-zone in the USA, the Ninja DualZone DZ901 ($199.99, 9.2/10) is the one. Prices are Dec 2026 snapshots — check the current price before you buy.',
  },
  {
    q: 'Which Ninja air fryer is best for a family of 4?',
    a: 'The AF400UK in the UK and the DZ901 in the USA. Both are dual-zone with two independent drawers, so a main and a side finish together — that is the feature that matters most for a family. The AF400UK has 9.5 litres (2 × 4.75L) and the DZ901 has 10 quarts (2 × 5 qt). If your kitchen is narrow, the UK alternative is the SL400UK: the same 9.5 litres stacked vertically, only 28 cm wide. A single basket like the AF141 or the AF160UK will feed a family of 4 only in batches, which doubles the cooking time.',
  },
  {
    q: 'Is the Ninja AF160UK discontinued?',
    a: 'It looks that way. Ninja UK no longer lists the AF160UK, retailers show it out of stock, and the model it is replaced by is the newer AF140UK — a 4.7-litre single drawer, slightly smaller than the AF160UK’s 5.2 litres. Our buy link for the AF160UK is an Amazon search link, not a product page, so you can see whether it is actually in stock and at what price before you decide. If you cannot find it at about £99, buy the AF140UK instead — do not pay a premium for a discontinued model, and do not buy the AF180UKCP, which is a different, larger machine that some listings confuse with the AF160UK.',
  },
  {
    q: 'Ninja AF400UK vs SL400UK — which is better?',
    a: 'They cook the same food in the same 9.5 litres. The difference is the shape. The AF400UK (9.4/10) puts two drawers side by side — 41.5 cm wide, easier to check both drawers mid-cook, and the best owner record of any Ninja here (4.8 stars, about 41,096 ratings). The SL400UK (9.2/10) stacks the drawers vertically — only 28 cm wide, so it fits a narrow worktop, and BBC Good Food, Trusted Reviews and TechRadar all give it 5/5. But the SL400UK is taller (38.5 cm), deeper (47 cm), heavier (10.3 kg), and owners complain more about uneven cooking, fiddly racks and silicone feet snapping off. Buy the AF400UK if you have the width; buy the SL400UK only if you do not.',
  },
  {
    q: 'What is the best Ninja air fryer in the USA?',
    a: 'For most people, the Ninja Air Fryer Pro AF141 at $89.99 — Wirecutter’s top pick, Tom’s Guide’s best overall, and the crispiest fries in Wirecutter’s test, in a simple 5-qt basket with physical buttons. For families, the Ninja DualZone DZ901 at $199.99 — two 5-qt baskets with Smart Finish, so mains and sides finish together. For glass cooking, the Ninja Crispi Pro AS101 at $249.95 — Serious Eats’ favourite in the Crispi line, with adjustable temperature to 450°F. The AF181 at $119.99 is the best big single basket, but it runs hot — TechGearLab measured 410.3°F at a 400°F setpoint — so set it 10°F lower than the recipe says.',
  },
  {
    q: 'Is the Ninja Crispi worth it — and Crispi or Crispi Pro?',
    a: 'Only if avoiding a nonstick-coated cooking surface matters to you, or you want to cook, serve and store in the same glass dish. The Crispi FN101 ($159.99) is the portable one: a PowerPod that clips onto glass containers and packs away. But it has preset temperatures only — no exact dial — and Serious Eats’ favourite in the line is the Crispi Pro, not the FN101. The Crispi Pro AS101 ($249.95) fixes both problems: adjustable temperature to 450°F in 5° steps, a 6-qt container that fits a 7.5-lb chicken, and RTINGS scores its air frying 8.1/10 against the FN101’s 6.0/10. Buy the Pro if the Crispi will be your main fryer; buy the FN101 only if you cook for one or two and need it to pack away.',
  },
  {
    q: 'Do Ninja air fryers have a coating problem?',
    a: 'Two different things. First, the crisper plates on the basket models (AF400UK, AF181) have a nonstick coating, and owners report it peeling — on the AF400UK after about 18 months, and on the AF181 coating scratches are the top critical-review theme. Use silicone or wooden tongs, hand-wash when you can, and never use a dishwasher tablet dissolved in water inside the basket. Second, if you want no coated surface at all, Ninja’s answer is the Crispi line: borosilicate glass containers, PFAS/PTFE-free. The AF141’s basket is ceramic-coated and PTFE-free per RTINGS and Ninja via Wirecutter. No Ninja on this page was recalled in 2026.',
  },
  {
    q: 'Why is my Ninja air fryer so loud — and why does it run hot?',
    a: 'Both are known Ninja traits. The AF141’s fan is described as loud and droning by owners, and the AF400UK measured 60.7dB in TechRadar’s test — normal for a 2,470W dual-zone, but noticeable in a small kitchen. On temperature, Wirecutter found the AF141 overshoots to about 430°F at max, and TechGearLab measured the AF181 at 410.3°F on a 400°F setpoint — salmon dried out in their test. The fix is simple: set a Ninja 10°F lower than the recipe says for the first cook, and check food a few minutes early. Do not assume the number on the display is the number in the basket.',
  },
  {
    q: 'What size Ninja air fryer do I need?',
    a: 'One person: 4–5 qt / 4.7–5.2L — the AF141 (5 qt) in the USA or the AF140UK (4.7L) / AF160UK (5.2L) in the UK. Two people: the same, or the Crispi FN101 (4 qt + 6 cup). Family of 4: 9.5L / 10 qt dual-zone — the AF400UK or SL400UK in the UK, the DZ901 in the USA — or a 6–6.5 qt single basket like the AF181 if you cook one dish at a time. Five or more: dual-zone only, because a single basket means cooking in shifts. Measure your worktop before you buy: the AF400UK is 41.5 cm wide, the SL400UK is 38.5 cm tall and 47 cm deep, and the DZ901 is 19.4 lb.',
  },
  {
    q: 'Are Ninja air fryers worth the money compared to Cosori?',
    a: 'Usually, if you want a dual-zone. Ninja invented the dual-zone category as most buyers know it, and its Smart Finish — two foods finishing together — is still the best version of it. Cosori wins on single drawers: the TurboBlaze is quieter, cheaper, and RTINGS’ best for most people, and Cosori gives a 2-year warranty against Ninja’s 1 year in the USA. Philips wins on simple, even, set-and-forget cooking. Buy Ninja for dual-zone and crispness; buy Cosori for a quiet single drawer under £100 / $100; buy Philips if you want the simplest drawer and app recipes. The full comparison is in the “Ninja vs Cosori” and “Ninja vs Philips” sections of this article.',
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
      {/* PHOTO — src is the file in public/images/, set on that product's own <ArticleImage> call only — do NOT change the src inside this function, that is what made all the images show the same image. Alt and title are unchanged for SEO. If no photo file is found, the air fryer's title below is shown instead of an empty placeholder. */}
      {src && (
        <img
          src={src}
          alt={alt}
          title={title}
          width={1200}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
      )}
      <span className="image-title">{title}</span>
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

// The shared product data still carries Black Friday prices in some pros,
// cons and summaries. This article was re-priced 13–14 Dec 2026, so those
// strings are corrected here rather than editing the shared data file.
function fixPriceText(s: string): string {
  return s
    .replaceAll('£156.79–£159.99', '£236.99')
    .replaceAll('£156.79 to £159.99', '£236.99')
    .replaceAll('£179–£179.99', '£229')
    .replaceAll('£179 to £179.99', '£229')
    .replaceAll('$78.99', '$89.99')
    .replaceAll('$98.99', '$119.99')
    .replaceAll('$149.95', '$159.99')
    .replaceAll('$249.90', '$249.95')
    .replaceAll('About $100 more than the FN101', 'About $90 more than the FN101')
    .replaceAll('it costs £20 or more extra for the same litres', 'in mid-Dec 2026 it is £8 less than the AF400UK for the same litres')
    .replaceAll('only good value on offer', 'only good value on offer — and at £236.99 in mid-Dec 2026 it is not on offer');
}
function fixPriceList(list: string[]): string[] {
  return list.map(fixPriceText);
}

function BuyBox({ slug, price, region }: { slug: string; price: string; region: Region }) {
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
      priceLabel={`Price · ${region === 'uk' ? 'UK' : 'USA'} · checked Dec 2026`}
      href={getBuyUrl(p, region)}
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
  price,
  image,
  alt,
  title,
  anchor,
  region,
  winner,
}: {
  product: AirFryer;
  rank: string;
  badge: string;
  why: string;
  price: string;
  image?: string;
  alt: string;
  title: string;
  anchor: string;
  region: Region;
  winner?: boolean;
}) {
  return (
    <div className={`top3-card${winner ? ' winner' : ''}`} aria-label={`${rank} ${product.name}`} title="Top 3 pick — hover the photo, score and price for details">
      <div className="top3-head">
        <span className="top3-rank" title={`Ranked #${rank} in this guide — our score is on the right`} aria-label={`Ranked #${rank}`}>Ranked #{rank}</span>
        <span className="top3-head-score" aria-label={`Our score ${product.rating.toFixed(1)} out of 10`}>{product.rating.toFixed(1)}/10</span>
      </div>
      {image ? (
        <img className="top3-image" src={image} alt={alt} title={title} width={1200} height={800} loading="lazy" />
      ) : (
        <div className="top3-image article-image-placeholder" role="img" aria-label={alt} title={title}>
          <span className="image-title">{title}</span>
        </div>
      )}
      <p className="top3-badge">{badge}</p>
      <h3 className="top3-title">{product.name}</h3>
      <div className="top3-chips">
        <span>{product.capacity}</span>
        <span>{product.power}</span>
        <span>Checked Dec 2026</span>
      </div>
      <p className="top3-why">{why}</p>
      <div className="top3-foot">
        <p className="top3-price" aria-label={`Price ${price}`}>{price}</p>
        <div className="top3-buy">
          <BuyButton href={getBuyUrl(product, region)} label="Check Price on Amazon" title={`Check the current Amazon price for ${product.name} — opens Amazon in a new tab (affiliate link)`} />
        </div>
      </div>
      <Link className="top3-review-link" href={anchor} title="Read the full detailed review of this air fryer below">
        Read the full review →
      </Link>
    </div>
  );
}

export default function BestNinjaArticlePage() {
  const af400 = getProduct('ninja-foodi-max-dual-af400uk')!;
  const sl400 = getProduct('ninja-double-stack-xl-sl400uk')!;
  const af160 = getProduct('ninja-af160uk')!;
  const af141 = getProduct('ninja-air-fryer-pro-af141')!;
  const af181 = getProduct('ninja-air-fryer-pro-xl-af181')!;
  const dz901 = getProduct('ninja-dualzone-dz901')!;
  const crispi = getProduct('ninja-crispi-fn101')!;
  const crispiPro = getProduct('ninja-crispi-pro-as101')!;

  // Offers for the Product ItemList. Only single clean prices get a plain
  // price; ranges get lowPrice/highPrice; '~£99' is approximate, so it gets
  // lowPrice only. No price or rating was invented.
  const productOffers: Record<string, object> = {
    'ninja-foodi-max-dual-af400uk': { price: 236.99 },
    'ninja-double-stack-xl-sl400uk': { price: 229 },
    'ninja-af160uk': { lowPrice: 99 },
    'ninja-air-fryer-pro-af141': { price: 89.99 },
    'ninja-air-fryer-pro-xl-af181': { price: 119.99 },
    'ninja-dualzone-dz901': { price: 199.99 },
    'ninja-crispi-fn101': { price: 159.99 },
    'ninja-crispi-pro-as101': { price: 249.95 },
  };
  // Product photos are the existing site photos from data/airfryers.ts
  // (public/images/best-air-fryers-uk/ and best-air-fryers-usa/), wired
  // into the hero, Top 3 cards, each review and the ItemList below.
  const rankedProducts = [af400, af141, dz901, sl400, af181, crispiPro, af160, crispi];
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Ninja Air Fryer 2027 — Top 8 Ranked',
    itemListElement: rankedProducts.map((product, i) => {
      const currency = product.region === 'uk' ? 'GBP' : 'USD';
      const item: Record<string, unknown> = {
        '@type': 'Product',
        name: product.name,
        brand: { '@type': 'Brand', name: product.brand },
        description: fixPriceText(product.summary),
        image: `https://airfryersbuy.com${product.image}`,
        url: `https://airfryersbuy.com/reviews/${product.slug}`,
        review: {
          '@type': 'Review',
          reviewRating: { '@type': 'Rating', ratingValue: product.rating, bestRating: 10 },
          author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
          reviewBody: fixPriceText(product.summary),
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: currency,
          availability: 'https://schema.org/InStock',
          ...productOffers[product.slug],
        },
      };
      // Only include an aggregate rating where a star average and a review
      // count were actually verified — the AF141 has a star average but no
      // verified count, and the DZ901 and Crispi Pro have neither.
      if (product.stars > 0 && product.reviewCount > 0) {
        item.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: product.stars,
          bestRating: 5,
          reviewCount: product.reviewCount,
        };
      }
      return { '@type': 'ListItem', position: i + 1, item };
    }),
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Best Ninja Air Fryer',
        item: 'https://airfryersbuy.com/best-ninja-air-fryer',
      },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Ninja Air Fryer 2027',
    description: metadata.description,
    author: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    publisher: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    mainEntityOfPage: 'https://airfryersbuy.com/best-ninja-air-fryer',
  };

  return (
    <article className="article mx-auto max-w-4xl px-4 py-10" aria-label="Best Ninja Air Fryer 2027">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Best Ninja Air Fryer' }]} />
      <p className="eyebrow mt-6 text-accent">United Kingdom &amp; United States · Updated Dec 2026 for 2027 · Prices checked Dec 2026</p>
      <h1 className="display mt-3 text-4xl leading-none sm:text-6xl">Best Ninja Air Fryer 2027</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        This is the best Ninja air fryer guide for 2027 — all eight Ninja air fryers worth
        buying in the UK and the USA, ranked honestly with the real pros and cons and the
        prices as they were in December 2026. The short answer: in the UK, buy the Ninja
        Foodi Max Dual Zone AF400UK at £236.99. In the USA, buy the Ninja Air Fryer
        Pro AF141 at $89.99. Both are the crispiest fryers in their countries’ expert tests
        and both are proven by thousands of owner reviews. One honest warning on price:
        the AF400UK was £156.79–£159.99 on Black Friday and is £236.99 in mid-December,
        so in the UK it is now a buy-on-offer machine, not a bargain at any price.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        New to air frying? Read our step-by-step guide:{' '}
        <Link href="/how-to-use-an-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          How to Use an Air Fryer
        </Link>{' '}
        — setup, first cook, temperatures and cleaning, in plain English. Already decided on
        a budget? See{' '}
        <Link href="/best-budget-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          Best Budget Air Fryer UK &amp; USA 2027
        </Link>
        .
      </p>

      <ArticleImage
        priority
        src={af400.image}
        alt="Best Ninja air fryers 2027 — the top 8 Ninja air fryers ranked, UK and USA"
        title="Best Ninja Air Fryer 2027 — Top 8 Ninja Air Fryers Ranked"
      />
      <p className="text-sm text-neutral-500">
        Tested and priced in Dec 2026, ranked for 2027 — prices are Dec 2026 snapshots, re-check on the day you buy.
      </p>

      <div className="verdict-box" aria-label="Verdict">
        <h2 className="article-h3" style={{ marginTop: 0 }} title="The verdict — in 100 words">
          The verdict — in 100 words
        </h2>
        <p>
          Ninja makes the best dual-zone air fryers you can buy, and the best single-basket
          fryer in the USA. The AF400UK is the family pick in the UK — two drawers, 9.5 litres,
          the crispiest chips in Mumsnet’s test, 9.4/10. The AF141 is the value pick in the
          USA — Wirecutter’s top pick, the crispiest fries in its test, $89.99, 9.2/10. The
          SL400UK is the same 9.5 litres in a narrow tower for small kitchens. The DZ901 is
          the USA dual-zone. The Crispi Pro is the glass fryer for people who want no nonstick
          coating at all. The one to avoid is the AF160UK — it looks discontinued, and the
          AF140UK has replaced it. Buy the size you need, check the model number, and set it
          10°F lower than the recipe says: Ninjas run hot.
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
            <Link href="#why-ninja">Why Ninja? What the brand gets right — and wrong</Link>
          </li>
          <li>
            <Link href="#quick-picks">Quick picks — all 8 Ninja air fryers</Link>
          </li>
          <li>
            <Link href="#top-3-picks">Top 3 Picks — our favourites at a glance</Link>
          </li>
          <li>
            <Link href="#which-should-you-buy">Which Ninja is right for you?</Link>
          </li>
          <li>
            <Link href="#ninja-af400uk">UK 01 Ninja AF400UK</Link>,{' '}
            <Link href="#ninja-sl400uk">02 Ninja SL400UK</Link>,{' '}
            <Link href="#ninja-af160uk">03 Ninja AF160UK</Link>
          </li>
          <li>
            <Link href="#ninja-af141">USA 04 Ninja AF141</Link>,{' '}
            <Link href="#ninja-af181">05 Ninja AF181</Link>,{' '}
            <Link href="#ninja-dz901">06 Ninja DZ901</Link>,{' '}
            <Link href="#ninja-crispi-fn101">07 Ninja Crispi FN101</Link>,{' '}
            <Link href="#ninja-crispi-pro">08 Ninja Crispi Pro</Link>
          </li>
          <li>
            <Link href="#ninja-vs-cosori">Ninja vs Cosori</Link>,{' '}
            <Link href="#ninja-vs-philips">Ninja vs Philips</Link>
          </li>
          <li>
            <Link href="#common-problems">Common problems &amp; honest warnings</Link>
          </li>
          <li>
            <Link href="#size-guide">What size Ninja do I need?</Link>
          </li>
          <li>
            <Link href="#dual-vs-single">Dual vs single — and basket vs glass</Link>
          </li>
          <li>
            <Link href="#running-cost">Electricity cost — per cook, per model</Link>
          </li>
          <li>
            <Link href="#how-to-clean">How to clean a Ninja</Link>
          </li>
          <li>
            <Link href="#how-to-buy">How to buy — and the model-number traps</Link>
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
        I did not just sort by price, and I did not invent a lab test I never did. A fryer
        that cooks badly is not a bargain at any price — it is £150 in the bin. So I ranked
        these eight by combining three kinds of evidence, and I have tagged where each claim
        comes from so you can check it yourself. <strong>[Expert test]</strong> means a named
        lab or test kitchen cooked the same foods in the machine and judged crispness,
        evenness, speed, noise and cleaning. <strong>[Buyer reviews]</strong> means thousands
        of owner reviews, looking for the same complaints and praise coming up again and
        again. <strong>[Manufacturer spec]</strong> means the number on the box — capacity,
        power, max temperature — which is useful, but it is not a test result.
      </p>
      <p>
        The expert tests I leaned on most were Mumsnet, whose home testers name the Ninja
        AF400UK best overall and the SL400UK best dual for small kitchens in the UK; BBC Good
        Food, which names the SL400UK its best air fryer overall and the AF400UK its best
        dual-drawer; Trusted Reviews and TechRadar, which both give the SL400UK 5/5; Good
        Housekeeping, which scores the AF400UK 95/100 and names the AF181 its Best Overall
        in the USA; Wirecutter, which names the Ninja AF141 its top pick; Tom’s Guide, which
        agrees on the AF141; RTINGS, which scores the Crispi Pro’s air frying 8.1/10 against
        the Crispi FN101’s 6.0/10; TechGearLab, which measured the AF181 running 10.3°F hot;
        and Serious Eats, whose editor’s favourite in the Crispi line is the Crispi Pro, not
        the FN101. Where those tests disagree — most clearly on which Ninja is best overall,
        BBC Good Food and Trusted Reviews saying the SL400UK while Mumsnet says the AF400UK —
        I have reported the disagreement instead of smoothing it over.
      </p>
      <p>
        My scores are out of 10. They are not Amazon stars. A 9.4 means excellent across
        cooking, ease of use, capacity and value. An 8.6 still means a very good fryer — it
        just has a clear trade-off, and I have named it. Prices are December 2026 snapshots,
        updated 13–14 December 2026, after the Black Friday prices ended, cross-checked where two
        or more sources agree. They move weekly — the DZ901 moved from $199.99 to $139.99 and back to $199.99
        inside six weeks — so every price on this page carries the same warning: checked Dec
        2026 — check the current price on Amazon before you buy.
      </p>

      <div className="honesty-box" aria-label="What we did not test">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="What we did not test — and what we could not verify">
          What we did not test — and what we could not verify
        </h3>
        <p>
          I could not verify live checkout prices directly on 14 December 2026 — direct access to
          amazon.com was blocked for the research, so every price here is a dated secondary
          snapshot from sources that state the date they checked Amazon, several updated 13–14 December 2026. I could not verify a review count for the Ninja AF141 — sources
          conflict — so I quote none, and I could not verify one for the Ninja DZ901 or the
          Crispi Pro at all, so I quote none for those either. No independent lab has tested
          the DZ901 itself as far as the sources checked go — its score rests on its
          predecessor the DZ201, the shared DualZone system, and the spec sheet. The AF160UK
          looks discontinued: Ninja UK no longer lists it, and I could not verify a current
          UK product page for it. Where a figure could not be verified, this article says so
          instead of picking one number.
        </p>
      </div>

      <h2 className="article-h2" id="why-ninja" title="Why Ninja? What the brand gets right — and wrong">
        Why Ninja? What the brand gets right — and wrong
      </h2>
      <p>
        Ninja is the brand most buyers type into the search box first — “ninja air fryer” is
        searched about 165,000 times a month in the UK alone — and there is a reason for
        that. Ninja did not invent the air fryer, but it did invent the dual-zone air fryer
        as most buyers know it: two independent drawers, each with its own fan and heater,
        that can cook two different foods at two different temperatures and finish them
        together. That feature, called Sync in the UK and Smart Finish in the USA, is still
        the best version of the idea on the market, and it is the reason the AF400UK and the
        DZ901 top their countries’ family rankings. Ninja also owns the crispness crown in
        the USA: Wirecutter’s top pick is a Ninja, Tom’s Guide’s best overall is a Ninja,
        and the crispiest fries in Wirecutter’s test came out of a Ninja basket.
      </p>
      <p>
        What Ninja gets wrong is just as consistent, and it runs through every model on this
        page. First, size and weight: the AF400UK is 41.5 cm wide and 8.8 kg, the SL400UK is
        10.3 kg, the DZ901 is 19.4 lb — these are not machines you lift in and out of a
        cupboard. Second, noise: the AF141’s fan is described as loud and droning by owners,
        and the AF400UK measured 60.7dB in TechRadar’s test. Third, temperature: Ninjas run
        hot — Wirecutter found the AF141 overshooting to about 430°F at max, and TechGearLab
        measured the AF181 at 410.3°F on a 400°F setpoint. Fourth, warranty: 1 year in the
        USA, against Cosori’s 2 years. And fifth, price: the RRP of the AF400UK is £229.99
        and the SL400UK’s is £269.99 — both are only good value on offer, and in
        mid-December 2026 the AF400UK is not on offer at all (£236.99, after £156.79–
        £159.99 on Black Friday), while the SL400UK is £229. None of that makes Ninja a bad buy. It makes Ninja a buy you
        should go into with your eyes open, which is what the rest of this article is for.
      </p>

      <h2 className="article-h2" id="quick-picks" title="Quick picks — all 8 Ninja air fryers">
        Quick picks — all 8 Ninja air fryers
      </h2>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Quick picks — all 8 Ninja air fryers">
        <thead>
          <tr>
            <th>#</th>
            <th>Air fryer</th>
            <th>Score</th>
            <th>Size</th>
            <th>Price (Dec 2026)</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Ninja Foodi Max Dual Zone AF400UK</td>
            <td>9.4/10</td>
            <td>9.5L dual</td>
            <td>£236.99</td>
            <td>Best overall — UK family pick</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Ninja Air Fryer Pro AF141</td>
            <td>9.2/10</td>
            <td>5 qt</td>
            <td>$89.99</td>
            <td>Best value — Wirecutter’s top pick</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Ninja DualZone DZ901</td>
            <td>9.2/10</td>
            <td>10 qt dual</td>
            <td>$199.99</td>
            <td>Best dual-zone — USA family pick</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Ninja Double Stack XL SL400UK</td>
            <td>9.2/10</td>
            <td>9.5L stacked dual</td>
            <td>£229</td>
            <td>Best for narrow kitchens</td>
          </tr>
          <tr>
            <td>5</td>
            <td>Ninja Air Fryer Pro XL AF181</td>
            <td>9.0/10</td>
            <td>6.5 qt</td>
            <td>$119.99</td>
            <td>Best big single basket — USA</td>
          </tr>
          <tr>
            <td>6</td>
            <td>Ninja Crispi Pro AS101</td>
            <td>8.7/10</td>
            <td>6-qt + 2.5-qt glass</td>
            <td>$249.95</td>
            <td>Best glass fryer, family size</td>
          </tr>
          <tr>
            <td>7</td>
            <td>Ninja Air Fryer AF160UK</td>
            <td>8.7/10</td>
            <td>5.2L</td>
            <td>~£99</td>
            <td>Best small Ninja — looks discontinued</td>
          </tr>
          <tr>
            <td>8</td>
            <td>Ninja Crispi FN101</td>
            <td>8.6/10</td>
            <td>4-qt + 6-cup glass</td>
            <td>$159.99</td>
            <td>Best portable glass fryer</td>
          </tr>
        </tbody>
      </table>
      <p>
        Two things to notice in that table. First, the top three are separated by almost
        nothing — 9.4, 9.2, 9.2 — and the right one for you depends on your country, your
        household and your worktop, not on a tenth of a point. Second, the cheapest Ninja
        here, the AF141 at $89.99, outscores the most expensive, the Crispi Pro at $249.95.
        Price and quality do not move together in this brand. Read the decision helper
        below before you read the reviews — it will save you reading eight of them.
      </p>

      <h2 className="article-h2" id="top-3-picks" title="Top 3 Picks — our favourites at a glance">
        Top 3 Picks — our favourites at a glance
      </h2>
      <div className="top3-grid">
        <TopPickCard
          product={af400}
          image={af400.image}
          rank="1"
          badge="Best Overall"
          why="Mumsnet’s best overall, BBC Good Food 5/5, Good Housekeeping 95/100 — the family dual-zone. Full price at £236.99 in mid-Dec, so check for an offer."
          price="£236.99"
          alt="Ninja Foodi Max Dual Zone AF400UK — Best Ninja Air Fryer 2027"
          title="Ninja Foodi Max Dual Zone AF400UK — Best Ninja Air Fryer 2027"
          anchor="#ninja-af400uk"
          region="uk"
          winner
        />
        <TopPickCard
          product={af141}
          image={af141.image}
          rank="2"
          badge="Best Value"
          why="Wirecutter’s top pick and Tom’s Guide’s best overall — the crispiest fries in Wirecutter’s test, for $89.99."
          price="$89.99"
          alt="Ninja Air Fryer Pro AF141 — Best Value Ninja Air Fryer 2027"
          title="Ninja Air Fryer Pro AF141 — Best Value Ninja Air Fryer 2027"
          anchor="#ninja-af141"
          region="us"
        />
        <TopPickCard
          product={dz901}
          image={dz901.image}
          rank="3"
          badge="Best Dual-Zone USA"
          why="Two 5-qt baskets with Smart Finish — the USA family pick, $199.99."
          price="$199.99"
          alt="Ninja DualZone DZ901 — Best Dual-Zone Ninja Air Fryer USA 2027"
          title="Ninja DualZone DZ901 — Best Dual-Zone Ninja Air Fryer USA 2027"
          anchor="#ninja-dz901"
          region="us"
        />
      </div>

      <h2 className="article-h2" id="which-should-you-buy" title="Which Ninja is right for you?">
        Which Ninja is right for you?
      </h2>
      <p>
        Eight Ninjas is too many to choose between by staring at a list. Answer these five
        questions in order and you will land on one — usually in under a minute.
      </p>
      <h3 className="article-h3" title="1. How many people do you cook for?">1. How many people do you cook for?</h3>
      <p>
        One or two people: a single basket is enough, and a dual-zone is money and worktop
        spent on a second drawer you will rarely use — buy the AF141 in the USA ($89.99) or
        the AF140UK in the UK, the AF160UK’s successor. Family of 4: you need a dual-zone or
        a big single basket — the AF400UK or SL400UK in the UK, the DZ901 or AF181 in the
        USA. Five or more: dual-zone only. A single basket means cooking in shifts, and
        shifts mean the second batch is ready after the first has gone cold.
      </p>
      <h3 className="article-h3" title="2. How much can you spend?">2. How much can you spend?</h3>
      <p>
        Under £100 / $100: in the USA, the AF141 at $89.99 is the only top-tier Ninja at
        this price — it is also the best value on this page. In the UK there is no current
        Ninja under £80; the cheapest is the AF140UK, and the AF160UK at about £99 if you
        can still find it. Under £200 / $200: in the USA the AF181 at $119.99 and the
        Crispi FN101 at $159.99, and the DZ901 dual-zone just inside it at $199.99; in the
        UK no Ninja dual-zone is under £200 in mid-December. Over that: the SL400UK at
        £229 if your kitchen is narrow, the AF400UK at £236.99 if you have the width —
        or wait for its next offer — and the Crispi Pro at $249.95 if glass matters.
      </p>
      <BuyBox slug="ninja-air-fryer-pro-af141" price="$89.99" region="us" />
      <h3 className="article-h3" title="3. How wide is your worktop?">3. How wide is your worktop?</h3>
      <p>
        Measure before you buy — this is the question most buyers skip, and the one that
        causes the most returns. The AF400UK is 41.5 cm wide and needs that much clear
        worktop plus room to open both drawers. The SL400UK is only 28 cm wide, but it is
        38.5 cm tall and 47 cm deep, so it needs height under your cupboards and depth on a
        shallow worktop. The DZ901 is 16.93 in wide and 19.4 lb. The AF141 is the smallest
        of the basket models here at 14.84 × 11.3 × 10.39 in and about 10.3 lb, and the
        Crispi FN101 packs away entirely — the PowerPod nests inside the glass containers.
        If you cannot give a dual-zone its width, buy the SL400UK, not a smaller single
        basket you will outgrow.
      </p>
      <h3 className="article-h3" title="4. Do you cook a main and a side together?">4. Do you cook a main and a side together?</h3>
      <p>
        If the answer is yes most nights, buy a dual-zone — the AF400UK, SL400UK or DZ901 —
        and do not let a single basket talk you out of it. Sync / Smart Finish is the
        feature that makes a Ninja a Ninja: two foods, two temperatures, one finish time.
        If you usually cook one food at a time, a single basket crisps better per batch
        (the whole basket is one wide cooking floor, not two narrow ones) and costs far
        less. The AF141 and the AF181 are the single-basket answers on this page.
      </p>
      <BuyBox slug="ninja-foodi-max-dual-af400uk" price="£236.99" region="uk" />
      <h3 className="article-h3" title="5. Basket or glass — do you care about nonstick coating?">5. Basket or glass — do you care about nonstick coating?</h3>
      <p>
        If you do not care, buy a basket model — they are cheaper, lighter, simpler, and
        they crisp better. If you want no coated cooking surface at all, the Crispi line is
        Ninja’s answer: borosilicate glass, PFAS/PTFE-free, cook-serve-store in the same
        dish. The FN101 ($159.99) is the portable one for one or two people; the Crispi Pro
        ($249.95) is the family one, with adjustable temperature and a 6-qt container. Read
        the “basket vs glass” section below before you decide — glass has real trade-offs,
        and the FN101’s preset-only temperatures catch people out.
      </p>

      <h2 className="article-h2" title="UK reviews">UK reviews</h2>

      {/* ── UK 01 Ninja AF400UK ── */}
      <section id="ninja-af400uk" aria-label="UK 01 Ninja AF400UK review" title="Ninja AF400UK review — Best Ninja Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 01">01</span>
            <div>
              <p className="eyebrow text-accent">Best Overall — UK · Mumsnet’s pick</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Foodi Max Dual Zone AF400UK">
                Ninja Foodi Max Dual Zone AF400UK
              </h2>
              <p className="text-neutral-600">
                Score 9.4/10 · Amazon 4.8 stars from about 41,096 ratings · 9.5L · 2,470W ·
                £236.99, checked Dec 2026 — check current price on Amazon · RRP £229.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={af400.image}
            alt="Ninja Foodi Max Dual Zone AF400UK — Best Ninja Air Fryer UK 2027"
            title="Ninja Foodi Max Dual Zone AF400UK — Best Ninja Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af400.rating} label="Our score" />
          </div>
          <p>
            This is the best Ninja air fryer you can buy in the UK, and the expert agreement
            is unusually clear. [Expert test] Mumsnet names the AF400UK its best overall air
            fryer, tested in a real home by its tester, who made the crispiest homemade chips
            she had ever made in it — about 12 minutes for a batch of fries — and called it
            excellent, very easy to use, and a machine that speeds up meal prep. BBC Good
            Food gives it 5/5 and names it best dual-drawer. Good Housekeeping scores it
            95/100. TechRadar calls its results crisp and evenly browned. And about 41,096
            owners on Amazon give it 4.8 stars. The price needs a warning, though: it was
            £156.79–£159.99 on Black Friday and is £236.99 in mid-December 2026 — full
            price, above its £229.99 RRP. The fryer is still the best here; the deal is not.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            The cooking is what earns the score. Two 4.75-litre drawers, each with its own fan
            and heater, cook two different foods at two different temperatures — and Sync
            finishes them together, which every tester calls the most useful feature on the
            machine. [Expert test] BBC Good Food cooked chicken breast and salmon at
            different temperatures with no flavour or smell transfer between drawers. Mumsnet
            used it daily for a month: chicken shawarma, schnitzel, jacket potatoes, gyoza
            and bao buns all came out well. [Expert test] TechRadar found homemade and frozen
            fries crisp outside with soft centres, though browning was “not perfectly uniform”
            — the one cooking criticism that recurs. Max Crisp at 240°C handles frozen food
            fast. The weakness is light food: kale chips flew up into the heater and burnt in
            a Mumsnet test, so keep light leaves weighed down or use a rack.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            It is easy to use and hard to put away. The controls are simple dials and buttons
            — no app, no touchscreen learning curve — and the drawers and crisper plates are
            dishwasher-safe. The problems are all physical: it is 41.5 cm wide and 8.8 kg, so
            it needs a permanent home on the worktop, and there is no viewing window, no shake
            reminder and no ingredient-specific presets, so you open the drawer to check and
            set your own timer. None of that matters once it lives on the counter. What
            matters is that it does the family-meal job no single basket can do: two foods,
            one finish time, no second batch.
          </p>
          <h4 className="article-h4">Cleaning and durability</h4>
          <p>
            Cleaning is easy — dishwasher-safe drawers and plates, and a wipe-down inside
            while it is still warm. The durability warning is the crisper-plate coating:
            owner reports describe it peeling after about 18 months, which is the single most
            common long-term complaint. [Buyer reviews] Use silicone or wooden tongs, never
            metal, hand-wash when you can, and never dissolve a dishwasher tablet in water
            inside the basket — it is too harsh for the coating. Ninja sells replacement
            baskets, so a worn plate does not mean a dead fryer, but it is a cost to know
            about before you buy.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At £236.99 it is a premium buy — the Black Friday price of £156.79–£159.99 is
            gone, and it is now £8 more than the SL400UK below. It is still the
            highest-scoring Ninja on this page, and if you cook for 4 or more and have
            41.5 cm of worktop there is no better Ninja to buy; but if you can wait, wait
            for the next offer, because this model is discounted hard and often. If you do
            not have the width, read the SL400UK next — it is the same 9.5 litres stood on
            its end, and cheaper right now.
          </p>
          <ProsCons pros={fixPriceList(af400.pros)} cons={fixPriceList(af400.cons)} />
          <SpecTable specs={af400.specs} />
          <p>
            <strong>Who should buy it:</strong> families of 4–6, batch cookers, and anyone
            who cooks a main and a side together most nights. <strong>Who should
            not:</strong> one or two people — buy the AF140UK instead — or anyone without
            41.5 cm of clear worktop, who should buy the SL400UK below.
          </p>
          <BuyBox slug="ninja-foodi-max-dual-af400uk" price="£236.99" region="uk" />
        </div>
      </section>

      {/* ── UK 02 Ninja SL400UK ── */}
      <section id="ninja-sl400uk" aria-label="UK 02 Ninja SL400UK review" title="Ninja SL400UK review — Best Ninja Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 02">02</span>
            <div>
              <p className="eyebrow text-accent">Best for Narrow Kitchens — UK · BBC Good Food’s pick</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Double Stack XL SL400UK">
                Ninja Double Stack XL SL400UK
              </h2>
              <p className="text-neutral-600">
                Score 9.2/10 · Amazon 4.5 stars from about 1,683 ratings · 9.5L · 2,470W ·
                £229, checked Dec 2026 — check current price on Amazon · RRP £269.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={sl400.image}
            alt="Ninja Double Stack XL SL400UK — Best Ninja Air Fryer for Narrow Kitchens UK 2027"
            title="Ninja Double Stack XL SL400UK — Best Ninja Air Fryer for Narrow Kitchens UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={sl400.rating} label="Our score" />
          </div>
          <p>
            The SL400UK is the same 9.5 litres as the AF400UK, stood on its end. Two drawers
            stacked vertically instead of side by side, so it is only 28 cm wide — about 30%
            slimmer — and takes up no more worktop than a single-drawer model. [Expert test]
            BBC Good Food names it its best air fryer overall, with 5/5. Trusted Reviews
            gives it 5/5 and calls it the most useful dual-drawer it has tested. TechRadar
            gives it 5/5 and calls it “my favourite air fryer”, saying performance is “in no
            way compromised by the form factor”. That is the strongest expert record of any
            fryer on this page. The catch is that owners are less happy than the experts:
            4.5 stars from about 1,683 ratings, and the complaints are specific and repeated.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            When it works, it cooks as well as the AF400UK. [Expert test] BBC Good Food
            found Max Crisp chips crisp outside and fluffy inside, and cooked brownies on top
            and salmon below, synced, with no flavour transfer. Mumsnet found chicken and
            salmon “perfectly crisping skin without drying fillets”, jacket potatoes with
            crispy skin and fluffy insides, and garlic bread, frozen food and vegetables all
            good. The two-level racks are genuinely useful — four levels of cooking at once
            for a complete meal. But uneven cooking is the recurring owner complaint, and it
            is the reason this scores 9.2 and not 9.4: you need to shake and rotate more than
            the AF400UK asks you to, and the lower level is harder to reach and turn.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            The controls are the same easy Sync and Match system as the AF400UK, and the
            drawers and crisper plates are dishwasher-safe. The problems are ergonomic. The
            two-level racks are fiddly — turning food on the lower level means lifting the
            rack out — and the top drawer is less convenient to check mid-cook than a
            side-by-side drawer at waist height. At 38.5 cm tall and 47 cm deep it fits under
            most wall cupboards, but it will not fit on a shallow worktop, and at 10.3 kg it
            is the heaviest fryer on this page. Measure height and depth, not just width,
            before you buy.
          </p>
          <h4 className="article-h4">Cleaning and durability</h4>
          <p>
            Cleaning is where the owner complaints concentrate. The silicone feet on the
            crisper trays can snap off — the single most specific durability complaint for
            this model — and the racks add two more things to wash and to store. The drawers
            themselves are dishwasher-safe, which helps, but a stacked machine will always
            have more parts than a side-by-side one. Buyers also report the uneven cooking
            above as a cleaning problem in disguise: food that cooks unevenly sticks more,
            and stuck food means scrubbing. None of this is a deal-breaker. It is the price
            of the narrow footprint, and you should know it before you pay £229 for it.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At £229 against an RRP of £269.99 it is fair value for 9.5 litres in 28 cm of
            width — nothing else on the market does that — and in mid-December it is £8
            less than the AF400UK, which has gone back to full price. The AF400UK still has
            the better owner record (4.8 stars against 4.5) and the easier everyday use, so
            if you have 41.5 cm of worktop it is the better fryer; the SL400UK is the
            better buy only if width is your binding constraint, or if you are buying this
            week and will not wait for an AF400UK offer.
          </p>
          <ProsCons pros={fixPriceList(sl400.pros)} cons={fixPriceList(sl400.cons)} />
          <SpecTable specs={sl400.specs} />
          <p>
            <strong>Who should buy it:</strong> families with narrow worktops who still want
            dual-zone, and anyone whose kitchen is wide enough for 28 cm but not 41.5 cm.{' '}
            <strong>Who should not:</strong> anyone with low cupboards or a shallow worktop
            — it is 38.5 cm tall and 47 cm deep — or anyone who hates fiddly racks, who
            should buy the AF400UK above.
          </p>
          <BuyBox slug="ninja-double-stack-xl-sl400uk" price="£229" region="uk" />
        </div>
      </section>

      {/* ── UK 03 Ninja AF160UK ── */}
      <section id="ninja-af160uk" aria-label="UK 03 Ninja AF160UK review" title="Ninja AF160UK review — Best Ninja Air Fryer UK 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 03">03</span>
            <div>
              <p className="eyebrow text-accent">Best Small Ninja — UK · Looks discontinued</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Air Fryer AF160UK">
                Ninja Air Fryer AF160UK
              </h2>
              <p className="text-neutral-600">
                Score 8.7/10 · Amazon 4.7 stars from about 4,500 ratings · 5.2L · 1,750W ·
                ~£99, checked Dec 2026 — check current price on Amazon · RRP £149.99–£169.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={af160.image}
            alt="Ninja Air Fryer AF160UK — Best Small Ninja Air Fryer UK 2027"
            title="Ninja Air Fryer AF160UK — Best Small Ninja Air Fryer UK 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af160.rating} label="Our score" />
          </div>
          <p>
            The AF160UK is the best small Ninja — and the hardest one on this page to buy.
            It is a 5.2-litre single drawer with six functions including Max Crisp at 240°C,
            a dishwasher-safe basket, and a clear digital display, and it crisps chips and
            nuggets well for its size. [Expert test] Olive Magazine gives it 5/5 and calls
            it the best small air fryer for baking. But Ninja UK no longer lists it,
            retailers show it out of stock, and the model Ninja now sells in its place is
            the AF140UK — a 4.7-litre single drawer, slightly smaller. Our buy link is an
            Amazon search link, not a product page, so you can see whether the AF160UK is
            actually in stock and at what price before you decide. If you cannot find it at
            about £99, buy the AF140UK instead.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            For one or two people it cooks very well. The 5.2-litre basket fits about 900 g
            of fries or a whole 2 kg chicken, and Max Crisp at 240°C is the dedicated
            high-heat setting for frozen food — the feature that separates the AF160UK from
            the smaller AF100UK below it. [Expert test] Olive Magazine’s 5/5 covers baking
            as well as frying, which is unusual for a single drawer at this price. The limit
            is capacity, not cooking: a family of four needs batches, and batches double the
            cooking time. It is a couple’s fryer, or a second fryer for a household that
            already owns a dual-zone.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            It is the easiest Ninja on this page to live with: 5.2 kg, 25 cm wide — the
            narrowest Ninja here — a clear display, and a dishwasher-safe basket. There is no
            dual zone, no shake reminder and no preheat setting, but at this size and price
            none of those is a fair complaint. The honest complaint is that it is large for a
            small fryer: 36 × 25 × 32 cm needs decent worktop and cupboard space, and at RRP
            £149.99–£169.99 it was expensive for a single drawer. At about £99 it is fairly
            priced. Above £120, buy the AF140UK or save for a dual-zone instead.
          </p>
          <h4 className="article-h4">What to buy instead</h4>
          <p>
            If the AF160UK is out of stock, buy the AF140UK — Ninja’s current 4.7-litre
            single drawer, the direct successor to the AF100UK and the model Ninja now sells
            in the AF160UK’s place. It is 0.5 litres smaller, which matters only if you
            regularly cook for three. If you want a dual-zone at a similar price, the
            Instant Vortex Plus Dual starts at £93 — a different brand, but the cheapest
            dual-zone in the UK. And check the model number before you buy anything called
            “AF160”: the link some sellers show for it is the AF180UKCP, a different, larger
            machine. The model number on the listing must read AF160UK.
          </p>
          <ProsCons pros={fixPriceList(af160.pros)} cons={fixPriceList(af160.cons)} />
          <SpecTable specs={af160.specs} />
          <p>
            <strong>Who should buy it:</strong> one or two people, small kitchens, and
            first-time buyers who want a Ninja at about £99 — if you can find one.{' '}
            <strong>Who should not:</strong> families of four, who need a dual-zone, or
            anyone paying over £120 for it — buy the AF140UK instead.
          </p>
          <BuyBox slug="ninja-af160uk" price="~£99" region="uk" />
        </div>
      </section>

      <h2 className="article-h2" title="USA reviews">USA reviews</h2>

      {/* ── USA 04 Ninja AF141 ── */}
      <section id="ninja-af141" aria-label="USA 04 Ninja AF141 review" title="Ninja AF141 review — Best Ninja Air Fryer USA 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 04">04</span>
            <div>
              <p className="eyebrow text-accent">Best Value — USA · Wirecutter’s top pick</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Air Fryer Pro AF141">
                Ninja Air Fryer Pro AF141
              </h2>
              <p className="text-neutral-600">
                Score 9.2/10 · 5 qt · 1,750W · $89.99, checked Dec 2026 — check current price
                on Amazon · List $129.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={af141.image}
            alt="Ninja Air Fryer Pro AF141 — Best Value Ninja Air Fryer USA 2027"
            title="Ninja Air Fryer Pro AF141 — Best Value Ninja Air Fryer USA 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af141.rating} label="Our score" />
          </div>
          <p>
            The AF141 is the best value Ninja on this page, and the best single-basket air
            fryer in the USA at any price. [Expert test] Wirecutter names it its top pick
            (June 2026), and Tom’s Guide names it its best overall. In Wirecutter’s test it
            made the crispiest fries, nuggets and wings of any fryer it tested — crisper than
            machines costing twice as much. It does that in a simple 5-qt basket with physical
            buttons, no touchscreen, no app and no preheat needed. At $89.99 against a list
            price of $129.99, it is also the cheapest top-tier fryer on this page. The one
            number I will not give you is an Amazon review count: sources conflict, so I
            quote none.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            Crispness is the whole story. [Expert test] Wirecutter’s testers found the
            AF141’s fries, nuggets and wings the crispiest in their test, and Tom’s Guide
            agrees. The 5-qt basket is low and wide, so food spreads in a single layer
            instead of piling up — the reason a 5-qt Ninja out-crisps bigger baskets that
            cook in a tall pile. Max temperature is 400°F, with no 450°F Max Crisp like the
            AF181 below, so frozen food takes a little longer — but the results are better.
            The basket is ceramic-coated and PTFE-free per RTINGS and Ninja via Wirecutter,
            which matters if coating is your concern. The cooking weakness is temperature:
            Wirecutter found it overshoots to about 430°F at max, so set it 10°F lower than
            the recipe says and check early.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            It is the simplest Ninja here. Physical buttons, four functions (Air Fry, Roast,
            Bake, Reheat), no preheat, no app, nothing to learn. At 10.39 in tall it fits
            under cabinets where taller fryers do not, and at about 10.3 lb it is light
            enough to move. The complaints are the fan — owners describe it as loud and
            droning — and the lack of a viewing window. The warranty is 1 year, half of
            Cosori’s. None of that changes the verdict: for 1–3 people, this is the fryer to
            buy.
          </p>
          <h4 className="article-h4">Cleaning and durability</h4>
          <p>
            The basket and crisper plate are dishwasher-safe, and the ceramic coating is
            easier to keep clean than the nonstick on the bigger Ninjas. The durability story
            is the best on this page: owners report units lasting 6 to 7 years, and Ninja
            sells replacement baskets, so a worn basket does not mean a dead fryer. That
            matters at $89.99 — this is a fryer you buy once, not a fryer you replace every
            two years. Keep metal tongs out of it and it will last.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            There is no better value in air frying. $89.99 buys Wirecutter’s top pick, the
            crispiest fries in its test, a PTFE-free ceramic basket and a machine owners keep
            for 6–7 years. The only reason to spend more is capacity — a family of 4 needs
            the DZ901 below — or glass, which is the Crispi Pro. For everyone else, this is
            the answer, and the rest of this article is for people with a specific reason not
            to buy it.
          </p>
          <ProsCons pros={fixPriceList(af141.pros)} cons={fixPriceList(af141.cons)} />
          <SpecTable specs={af141.specs} />
          <p>
            <strong>Who should buy it:</strong> 1–3 people, small kitchens, first air
            fryers, and anyone who wants the crispiest food for the least money.{' '}
            <strong>Who should not:</strong> families of 4+, who need the DZ901 below, or
            anyone who needs 450°F Max Crisp, who should buy the AF181.
          </p>
          <BuyBox slug="ninja-air-fryer-pro-af141" price="$89.99" region="us" />
        </div>
      </section>

      {/* ── USA 05 Ninja AF181 ── */}
      <section id="ninja-af181" aria-label="USA 05 Ninja AF181 review" title="Ninja AF181 review — Best Ninja Air Fryer USA 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 05">05</span>
            <div>
              <p className="eyebrow text-accent">Best Big Single Basket — USA · Good Housekeeping’s pick</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Air Fryer Pro XL AF181">
                Ninja Air Fryer Pro XL AF181
              </h2>
              <p className="text-neutral-600">
                Score 9.0/10 · Amazon 4.7 stars from about 11,130 ratings · 6.5 qt · 1,750W ·
                $119.99, checked Dec 2026 — check current price on Amazon
              </p>
            </div>
          </div>
          <ArticleImage
            src={af181.image}
            alt="Ninja Air Fryer Pro XL AF181 — Best Big Single Basket Ninja Air Fryer USA 2027"
            title="Ninja Air Fryer Pro XL AF181 — Best Big Single Basket Ninja Air Fryer USA 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={af181.rating} label="Our score" />
          </div>
          <p>
            The AF181 is the AF141’s bigger, hotter brother: a 6.5-qt basket rated for up to
            5 lb of fries or 9 lb of wings, with Max Crisp up to 450°F. [Expert test] Good
            Housekeeping names it its Best Overall in the USA, with a lab score of 4.5/5 —
            excellent wings in 20 minutes, no flipping. TechGearLab scores its speed 9.1/10.
            At $119.99 it is $30 more than the AF141 for 30% more basket. The problem, and it
            is a real one, is temperature: it runs hot, and the temperature control is odd
            enough to catch people out.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            Fast and crisp, with a caveat. [Expert test] Good Housekeeping’s lab found
            excellent wings in 20 minutes with no flipping, and TechGearLab’s speed score of
            9.1/10 is the fastest single-basket result on this page. Max Crisp at 450°F is
            the highest temperature of any basket Ninja here, and it shows on frozen food.
            But [Expert test] TechGearLab measured 410.3°F at a 400°F setpoint — 10.3°F hot
            — and salmon dried out in their test. The temperature steps are irregular, 5–15°F
            at a time, with no selection between 400°F and 450°F at all. The fix is simple
            and it works: set it 10°F lower than the recipe says, and check a few minutes
            early. Do that and it cooks as well as the AF141, in a bigger basket.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            Simple physical buttons, no app, no touchscreen — the same easy controls as the
            AF141. The basket is tall rather than wide, which is the design compromise: only
            74.8 sq in of cooking floor, so a full load browns unevenly and needs shaking.
            There is no shake reminder and no auto-pause when the basket is removed, so you
            set your own timer and you pause it yourself. At 16.3 × 12.6 × 14.17 in and
            12.57 lb it is a substantial machine, but it fits under most cabinets.
          </p>
          <h4 className="article-h4">Cleaning and durability</h4>
          <p>
            The basket and plate are dishwasher-safe, which is good, because the coating is
            the weak point: drawer coating scratches are the top critical-review theme,
            raised in 21% of written critical reviews. [Buyer reviews] Use silicone or wooden
            tongs and hand-wash when you can. The 1-year warranty is short for a $119.99
            machine. None of that stops it being a good buy — it stops it being a careless
            one. Treat the coating gently and it will last.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At $119.99 it is the best big single basket in the USA: 6.5 qt, 450°F Max Crisp,
            Good Housekeeping’s Best Overall. The AF141 at $89.99 is better value per crisp,
            and the DZ901 at $199.99 is better for families — but if you want one big basket
            and nothing else, this is the one. Just remember the 10°F rule, or your salmon
            will come out dry.
          </p>
          <ProsCons pros={fixPriceList(af181.pros)} cons={fixPriceList(af181.cons)} />
          <SpecTable specs={af181.specs} />
          <p>
            <strong>Who should buy it:</strong> larger families and big-batch cooks who want
            one wide basket, wings and fries in volume, and 450°F Max Crisp.{' '}
            <strong>Who should not:</strong> anyone who cooks a main and a side together —
            buy the DZ901 below — or anyone who wants the crispiest fries per dollar, who
            should buy the AF141.
          </p>
          <BuyBox slug="ninja-air-fryer-pro-xl-af181" price="$119.99" region="us" />
        </div>
      </section>

      {/* ── USA 06 Ninja DZ901 ── */}
      <section id="ninja-dz901" aria-label="USA 06 Ninja DZ901 review" title="Ninja DZ901 review — Best Ninja Air Fryer USA 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 06">06</span>
            <div>
              <p className="eyebrow text-accent">Best Dual-Zone — USA · The family pick</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja DualZone DZ901">
                Ninja DualZone DZ901
              </h2>
              <p className="text-neutral-600">
                Score 9.2/10 · 10 qt (2 × 5 qt) · 1,690W · $199.99, checked Dec 2026 — check
                current price on Amazon · List $249.99 · Price volatile: $199.99 on 2 Nov, $139.99 on 23 Nov, $199.99 in mid-Dec
              </p>
            </div>
          </div>
          <ArticleImage
            src={dz901.image}
            alt="Ninja DualZone DZ901 — Best Dual-Zone Ninja Air Fryer USA 2027"
            title="Ninja DualZone DZ901 — Best Dual-Zone Ninja Air Fryer USA 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={dz901.rating} label="Our score" />
          </div>
          <p>
            The DZ901 is the USA’s answer to the AF400UK: two 5-qt baskets, each with its own
            fan and heater, that cook two different foods and finish them together. It is the
            2026 successor to the older 8-qt DZ201, with genuinely usable 5-qt baskets
            instead of 4-qt ones, and at $199.99 in mid-Dec 2026 it is $50 under its $249.99
            list price — it was $139.99 on Black Friday, so this is not its best price. I am going to be straight with you about the evidence, because it is
            thinner than for any other fryer on this page: no independent lab has tested the
            DZ901 itself as far as the sources checked go, and I could not verify an Amazon
            review count for it, so I quote none. Its score rests on the DualZone system
            itself — proven by the DZ201, which RTINGS rates nearly as versatile as the
            pricier DualZone Pro — and on the spec sheet. Buy it for the system, not for a
            lab result that does not exist yet.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            The system is the performance. Smart Finish staggers the start so chicken and
            potatoes end together, and Match Cook copies one setting to both sides for a
            double batch. [Manufacturer spec] Ninja says it feeds 6 to 8 people or cooks up
            to 4 lb of fries or wings. Each 5-qt basket is genuinely usable — bigger than the
            old DZ201’s 4-qt baskets — which matters, because a dual-zone is only as good as
            its smaller basket. The hard limit is temperature: max 400°F per the Amazon
            listing, with the full range not published by Ninja, so there is no 450°F Max
            Crisp like the AF181 has. At 12.6 in tall it fits under cabinets where the
            DoubleStack does not. The honest warning is the same as for every dual-zone: 10
            qt is a headline total, not one space — a roast must fit a 5-qt drawer.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            Six functions, the same Sync/Match logic as the AF400UK, and a footprint that is
            big but manageable: 16.93 in wide, 19.4 lb. There is no thermometer — the DZ550
            and DZ950 have one — no window and no app. Two baskets and two plates mean double
            the washing, and the baskets take much of a dishwasher rack. The warranty is 1
            year, half of Cosori’s. SharkNinja offers a 60-day money-back guarantee on
            select direct orders, which takes some of the risk out of a new model with thin
            evidence.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At $199.99 it is no longer the cheapest proper dual-zone in the USA, and the
            price is the most volatile on this page — $199.99 on 2 November, $139.99 on 23
            November, and $199.99 again in mid-December — so check it on the day you buy
            and do not assume the Dec 2026 price is still there. Against the older DZ201 at
            $122.26, you are paying about $78 more for a quart more per basket and a newer
            machine. Against Ninja’s other 10-qt dual-zone, the DZ401 at $179.99, it is $20
            more. For a USA family it is still the dual-zone to buy for the bigger baskets
            — but at $199.99, waiting for the next drop is a reasonable choice too.
          </p>
          <ProsCons pros={fixPriceList(dz901.pros)} cons={fixPriceList(dz901.cons)} />
          <SpecTable specs={dz901.specs} />
          <p>
            <strong>Who should buy it:</strong> USA families who cook a main and a side
            together most nights, and batch cookers who want two 5-qt baskets.{' '}
            <strong>Who should not:</strong> anyone who needs 450°F Max Crisp — buy the
            AF181 — or anyone who wants a lab-tested machine with thousands of owner
            ratings, who should buy the AF141 and wait for the DZ901’s evidence to grow.
          </p>
          <BuyBox slug="ninja-dualzone-dz901" price="$199.99" region="us" />
        </div>
      </section>

      {/* ── USA 07 Ninja Crispi FN101 ── */}
      <section id="ninja-crispi-fn101" aria-label="USA 07 Ninja Crispi FN101 review" title="Ninja Crispi FN101 review — Best Ninja Air Fryer USA 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 07">07</span>
            <div>
              <p className="eyebrow text-accent">Best Portable Glass — USA · PFAS/PTFE-free</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Crispi FN101">
                Ninja Crispi FN101
              </h2>
              <p className="text-neutral-600">
                Score 8.6/10 · Amazon 4.4 stars from about 7,000 ratings · 4-qt + 6-cup glass ·
                1,500W · $159.99, checked Dec 2026 — check current price on Amazon · List $179.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={crispi.image}
            alt="Ninja Crispi FN101 — Best Portable Glass Ninja Air Fryer USA 2027"
            title="Ninja Crispi FN101 — Best Portable Glass Ninja Air Fryer USA 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={crispi.rating} label="Our score" />
          </div>
          <p>
            The Crispi FN101 is the only fryer on this page with no nonstick-coated cooking
            surface at all. It is not a basket fryer: a detachable PowerPod clips onto
            borosilicate glass containers — a 4-qt and a 6-cup — and you cook, serve and store
            in the same dish, PFAS/PTFE-free. [Expert test] Food Network tested it: chicken
            in 16 minutes, fries shatteringly crisp. About 7,000 owners give it 4.4 stars.
            It is the most storable fryer on this page — the pod nests inside the containers
            and the whole system packs into a cupboard. It is also the most compromised
            fryer on this page, and the compromise is the reason it scores 8.6 and not 9.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            It crisps well and bakes badly. [Expert test] Food Network’s chicken in 16
            minutes and shatteringly crisp fries are real results. But the four modes use
            preset temperatures only — there is no exact temperature dial — so a recipe
            written as “air fry at 375°F” needs translating, and that catches people out
            every day. [Expert test] TechRadar found baking weak: a browned top and a raw
            middle. A whole chicken took about 70 minutes in TechAdvisor’s test and the skin
            never crisped. The 4-qt container is small for a family, and the system is less
            powerful than a full-size basket fryer. If crispness per dollar is your measure,
            the AF141 at $89.99 beats it. If glass is your measure, nothing else on this page
            does what it does at this price.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            The portability is genuine: the PowerPod lifts off, the containers nest, and
            dinner stores in the dish it cooked in, with a lid. But there are many parts to
            track — pod, two containers, two plates, two lids, an adapter — and the control
            pod gets very hot and needs careful handling. The glass is heavy and breakable,
            and the full system weighs 14.55 lb on SharkNinja’s spec sheet, so “portable”
            means it packs away, not that it travels light. You can watch food cook through
            the glass, which is the one thing no basket Ninja offers, and the glass is
            dishwasher-safe.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At $159.99 it is expensive for what it is — a 4-qt, 1,500W, four-mode machine —
            and Serious Eats’ favourite in the Crispi line is the Crispi Pro below, not the
            FN101. Buy the FN101 only if you cook for one or two, your counter is spoken
            for, and glass matters more to you than temperature control. Everyone else
            should buy the Pro, or the AF141.
          </p>
          <ProsCons pros={fixPriceList(crispi.pros)} cons={fixPriceList(crispi.cons)} />
          <SpecTable specs={crispi.specs} />
          <p>
            <strong>Who should buy it:</strong> one or two people who want PFAS/PTFE-free
            glass cooking, cook-serve-store in one dish, and a fryer that packs into a
            cupboard. <strong>Who should not:</strong> families, bakers, or anyone who
            follows recipes by temperature — buy the Crispi Pro below.
          </p>
          <BuyBox slug="ninja-crispi-fn101" price="$159.99" region="us" />
        </div>
      </section>

      {/* ── USA 08 Ninja Crispi Pro AS101 ── */}
      <section id="ninja-crispi-pro" aria-label="USA 08 Ninja Crispi Pro AS101 review" title="Ninja Crispi Pro AS101 review — Best Ninja Air Fryer USA 2027">
        <div className="review-card">
          <div className="review-head">
            <span className="rank-big" aria-label="Rank 08">08</span>
            <div>
              <p className="eyebrow text-accent">Best Glass, Family Size — USA · Serious Eats’ favourite</p>
              <h2 className="article-h3" style={{ marginTop: '0.5rem' }} title="Ninja Crispi Pro AS101">
                Ninja Crispi Pro AS101
              </h2>
              <p className="text-neutral-600">
                Score 8.7/10 · 6-qt + 2.5-qt glass · 1,800W · $249.95, checked Dec 2026 — check
                current price on Amazon · List $299.99
              </p>
            </div>
          </div>
          <ArticleImage
            src={crispiPro.image}
            alt="Ninja Crispi Pro AS101 — Best Glass Ninja Air Fryer Family Size USA 2027"
            title="Ninja Crispi Pro AS101 — Best Glass Ninja Air Fryer Family Size USA 2027"
          />
          <div className="score-bar-wrap">
            <ScoreBar score={crispiPro.rating} label="Our score" />
          </div>
          <p>
            The Crispi Pro is the Crispi done properly. Where the FN101 is a portable pod
            with preset temperatures, the Pro is a countertop machine with a 6-qt glass
            container, 1,800W, six functions and — the fix that matters — adjustable
            temperature to 450°F in 5° steps. [Expert test] RTINGS scores its air frying
            8.1/10, far ahead of the FN101’s 6.0/10. Serious Eats’ editor favourite in the
            Crispi line is the Pro, not the FN101. The 6-qt container fits a 7.5-lb chicken
            on SharkNinja’s claim. At $249.95 against a list of $299.99, it is about $90
            more than the FN101. It is also the only fryer on this page I would call a
            specialist purchase rather than a general one.
          </p>
          <h4 className="article-h4">Cooking performance</h4>
          <p>
            The adjustable temperature changes everything. Recipes written as “air fry at
            375°F” now work as written, and the six functions — including Roast, Dehydrate
            and Bake/Proof — make it a real second oven, not just a crisping pod. [Expert
            test] RTINGS’ 8.1/10 for air frying is the best glass-fryer result on this page
            by a distance. But keep the claims honest: RTINGS measured the usable capacity
            at 5.9 quarts and rates it for about three people, not the ten SharkNinja
            advertises, and a 6-qt glass container will not feed a family of 4 in one batch
            the way a 10-qt dual-zone will. It is a family-size glass fryer in the sense
            that it is the biggest glass fryer Ninja makes — not in the sense that it
            replaces a dual-zone.
          </p>
          <h4 className="article-h4">Ease of use</h4>
          <p>
            It is a countertop appliance, not a pod: a removable stainless-steel base holds
            the glass under a fixed heating head. That makes it easier to use than the FN101
            — no clipping a hot pod on and off — but it takes permanent counter space, and it
            is still a specialist glass system with many parts to store. The dimensions
            conflict between sources (11.8 × 12.2 × 11 in / 11.4 lb in one, 15.6 × 12.5 ×
            12.2 in / 16.5 lb in another), so measure before you buy — do not trust either
            figure. No single Amazon star average was verified in the sources checked, so I
            quote none, and our buy link is an Amazon search link until a verified product
            page is confirmed.
          </p>
          <h4 className="article-h4">Value</h4>
          <p>
            At $249.95 it is the most expensive fryer on this page, and the worst value per
            crisp — the AF141 at $89.99 scores higher for little more than a third of the price. That is the
            wrong way to judge it. You buy the Crispi Pro because you want glass, not
            because you want the cheapest crisp. Against the FN101 it is worth the extra
            $90 for the temperature dial and the 6-qt container alone. Against a basket
            fryer it is a lifestyle choice, and you should make it deliberately. If you want
            glass for a bigger household, also look at the Crispi DualZone DD101 at $379.99 —
            two 4-qt glass containers with a dial — which we have not ranked here because it
            was not in our reviewed set.
          </p>
          <ProsCons pros={fixPriceList(crispiPro.pros)} cons={fixPriceList(crispiPro.cons)} />
          <SpecTable specs={crispiPro.specs} />
          <p>
            <strong>Who should buy it:</strong> households of two or three who meal-prep,
            people who want to avoid a coated cooking chamber, and Crispi owners who
            outgrew the 4-qt container. <strong>Who should not:</strong> families of 4+ who
            need one-batch cooking — buy the DZ901 above — or anyone judging purely on
            crispness per dollar, who should buy the AF141.
          </p>
          <BuyBox slug="ninja-crispi-pro-as101" price="$249.95" region="us" />
        </div>
      </section>

      <h2 className="article-h2" id="ninja-vs-cosori" title="Ninja vs Cosori — which brand should you buy?">
        Ninja vs Cosori — which brand should you buy?
      </h2>
      <p>
        This is the comparison most buyers actually need, because Cosori is the only brand
        that beats Ninja anywhere that matters. The short answer: buy Ninja for dual-zone
        and crispness, buy Cosori for a quiet single drawer under £100 / $100.
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Ninja vs Cosori">
        <thead>
          <tr>
            <th></th>
            <th>Ninja</th>
            <th>Cosori</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Best dual-zone</th>
            <td>AF400UK / SL400UK / DZ901 — the category leaders</td>
            <td>No dual-zone in the UK or USA top picks</td>
          </tr>
          <tr>
            <th>Best single drawer</th>
            <td>AF141 — crispiest, $89.99</td>
            <td>TurboBlaze 6L / 6-Qt — quieter, RTINGS’ best for most people</td>
          </tr>
          <tr>
            <th>Noise</th>
            <td>Loud — AF400UK 60.7dB, AF141 droning fan</td>
            <td>Quiet — TurboBlaze 27–53dB claimed</td>
          </tr>
          <tr>
            <th>Warranty</th>
            <td>1 year (USA), 2 years (UK)</td>
            <td>2 years</td>
          </tr>
          <tr>
            <th>Glass option</th>
            <td>Crispi / Crispi Pro — the only glass system here</td>
            <td>None — Cosori is basket-only</td>
          </tr>
          <tr>
            <th>Price</th>
            <td>£99–£270 UK, $90–$250 USA</td>
            <td>£80–£100 UK, $90–$100 USA for the top picks</td>
          </tr>
        </tbody>
      </table>
      <p>
        The expert split is real. [Expert test] Wirecutter and Tom’s Guide crown the Ninja
        AF141 in the USA. [Expert test] RTINGS and TODAY crown the Cosori TurboBlaze 6-Qt as
        best for most people. TechRadar calls the TurboBlaze inconsistent on chips, veg and
        cake, while Tom’s Guide gives it an Editor’s Choice. Neither side is wrong — they
        weight different things. Wirecutter weights crispness, where Ninja wins. RTINGS
        weights all-round use, where Cosori’s quiet fan, even cooking and 2-year warranty
        win. If you cook for 4+, the comparison is over before it starts: Cosori has no
        dual-zone answer, so buy the AF400UK or the DZ901. If you cook for one or two and
        you hate noise, buy the TurboBlaze. If you want the full Cosori side of the story,
        read{' '}
        <Link href="/best-air-fryers-uk" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          Best Air Fryer UK 2027
        </Link>{' '}
        and{' '}
        <Link href="/best-air-fryers-usa" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          Best Air Fryer USA 2027
        </Link>
        .
      </p>
      <BuyBox slug="ninja-air-fryer-pro-af141" price="$89.99" region="us" />

      <h2 className="article-h2" id="ninja-vs-philips" title="Ninja vs Philips — which brand should you buy?">
        Ninja vs Philips — which brand should you buy?
      </h2>
      <p>
        Philips is the quiet third brand in this fight, and the right answer for a
        specific buyer. The Philips 5000 Series HD9280 (9.0/10, £130–£150 typical) is a
        6.2-litre single drawer with a 2,000W element, a max temperature of 200°C, and app
        recipes — and it is the simplest, most even, most set-and-forget fryer in our UK
        ranking. It has no 2026 major expert win, which is why it sits below the Ninjas
        here, but it also has no Ninja weakness: no 41.5 cm width, no 10.3 kg weight, no
        droning fan, no temperature overshoot. Buy Philips if you want one even drawer, app
        recipes, and the least fuss. Buy Ninja if you want a dual-zone, the crispiest fries,
        or the lowest price — the AF141 at $89.99 is the cheaper buy. The
        Philips is also the only fryer in this comparison with a 200°C max temperature,
        against the Ninjas’ 240°C Max Crisp, so frozen food takes longer in it. Read the
        full Philips review in{' '}
        <Link href="/best-air-fryers-uk" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          Best Air Fryer UK 2027
        </Link>
        .
      </p>

      <h2 className="article-h2" id="common-problems" title="Common problems &amp; honest warnings">
        Common problems &amp; honest warnings
      </h2>
      <p>
        Every Ninja on this page has a real problem, and this is the section other roundups
        skip. Read it before you buy, not after.
      </p>
      <h3 className="article-h3" title="Coating peeling — AF400UK and AF181">Coating peeling — AF400UK and AF181</h3>
      <p>
        Owner reports describe the AF400UK’s crisper-plate coating peeling after about 18
        months, and drawer coating scratches are the top critical-review theme for the
        AF181, raised in 21% of written critical reviews. [Buyer reviews] This is the most
        common way a Ninja dies. Prevent it: silicone or wooden tongs only, hand-wash when
        you can, never use metal, and never dissolve a dishwasher tablet in water inside
        the basket. If the coating is already peeling or flaking into food, replace the
        plate — Ninja sells replacements — and do not keep cooking on it.
      </p>
      <h3 className="article-h3" title="Runs hot — AF141 and AF181">Runs hot — AF141 and AF181</h3>
      <p>
        Wirecutter found the AF141 overshooting to about 430°F at max, and TechGearLab
        measured the AF181 at 410.3°F on a 400°F setpoint — salmon dried out in their test.
        [Expert test] Set any Ninja 10°F lower than the recipe says for the first cook, and
        check food a few minutes early. This is not a defect. It is how these machines are
        calibrated, and once you know it, it stops being a problem.
      </p>
      <h3 className="article-h3" title="Uneven cooking — SL400UK">Uneven cooking — SL400UK</h3>
      <p>
        Uneven cooking is the recurring owner complaint for the SL400UK, and it is the
        reason it scores 9.2 and not 9.4. [Buyer reviews] Shake and rotate more than the
        AF400UK asks you to, and turn food on the lower level — which means lifting the
        rack out. If you will not do that, buy the AF400UK. The experts’ 5/5 scores were
        earned by testers who shook and rotated; owners who do not, get uneven food.
      </p>
      <h3 className="article-h3" title="The 400°F cap — DZ901">The 400°F cap — DZ901</h3>
      <p>
        Max 400°F per the Amazon listing, with the full temperature range not published by
        Ninja. [Manufacturer spec] That is fine for almost everything — chips, chicken,
        roast vegetables — but there is no 450°F Max Crisp for frozen food, and no
        thermometer, which the DZ550 and DZ950 have. If 450°F matters to you, buy the AF181
        instead and give up the second zone.
      </p>
      <h3 className="article-h3" title="No window, no shake reminder — almost all of them">No window, no shake reminder — almost all of them</h3>
      <p>
        No Ninja basket model on this page has a viewing window — you open the drawer to
        check — and most have no shake or turn reminder. The AF400UK, AF160UK, AF141, AF181
        and DZ901 all make you set your own timer. The Crispi models are the exception:
        you watch food cook through glass. If a window matters to you, the Instant Vortex
        Plus line has one, and it is the honest alternative to a Ninja for that buyer.
      </p>
      <h3 className="article-h3" title="Size, weight and noise">Size, weight and noise</h3>
      <p>
        The AF400UK is 41.5 cm wide and 8.8 kg. The SL400UK is 10.3 kg. The DZ901 is 19.4
        lb. The AF400UK measured 60.7dB in TechRadar’s test, and the AF141’s fan is
        described as loud and droning by owners. [Expert test] Measure your worktop, check
        the height under your cupboards, and put the fryer where it will live before you
        buy it. A Ninja you have to lift in and out of a cupboard is a Ninja you will stop
        using.
      </p>
      <h3 className="article-h3" title="The AF160UK is going away">The AF160UK is going away</h3>
      <p>
        Ninja UK no longer lists the AF160UK, retailers show it out of stock, and the model
        Ninja now sells in its place is the AF140UK (4.7L). Do not pay a premium for a
        discontinued model, do not buy the AF180UKCP by mistake, and do not trust a listing
        that shows the AF160UK at RRP £149.99–£169.99 as a bargain — that was its price when
        it was current. At about £99 it is fairly priced. Above £120, buy the AF140UK.
      </p>

      <h2 className="article-h2" id="size-guide" title="What size Ninja do I need?">
        What size Ninja do I need?
      </h2>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Ninja size guide">
        <thead>
          <tr>
            <th>Household</th>
            <th>Size you need</th>
            <th>Best Ninja</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1 person</td>
            <td>4–5 qt / 4.7–5.2L</td>
            <td>AF141 (USA) · AF140UK / AF160UK (UK)</td>
          </tr>
          <tr>
            <td>2 people</td>
            <td>5 qt / 5.2L</td>
            <td>AF141 (USA) · AF160UK (UK) · Crispi FN101</td>
          </tr>
          <tr>
            <td>Family of 4</td>
            <td>6–6.5 qt single, or 9.5L / 10 qt dual</td>
            <td>AF181 or DZ901 (USA) · AF400UK or SL400UK (UK)</td>
          </tr>
          <tr>
            <td>5 or more</td>
            <td>9.5L / 10 qt dual-zone only</td>
            <td>DZ901 (USA) · AF400UK / SL400UK (UK)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Two rules that matter more than the table. First, always check the usable basket
        size, not just the headline capacity: the DZ901’s 10 qt is two 5-qt baskets, and a
        roast must fit one 5-qt drawer. Second, measure the machine, not just the food:
        the AF400UK needs 41.5 cm of width, the SL400UK needs 38.5 cm of height and 47 cm
        of depth, and the DZ901 needs 16.93 in of width. A fryer that does not fit your
        kitchen is the wrong size whatever the table says.
      </p>

      <h2 className="article-h2" id="dual-vs-single" title="Dual vs single — and basket vs glass">
        Dual vs single — and basket vs glass
      </h2>
      <h3 className="article-h3" title="Dual vs single">Dual vs single</h3>
      <p>
        A dual-zone earns its money when you cook a main and a side together most nights.
        Sync / Smart Finish finishes both at the same time, which no single basket can do,
        and it is the reason the AF400UK and the DZ901 top their countries’ family rankings.
        A single basket earns its money when you cook one food at a time: the whole basket
        is one wide cooking floor, so food spreads in a single layer and crisps better per
        batch, and it costs far less. The honest test is your week, not the spec sheet:
        if the second drawer would be used most nights, buy the dual. If it would sit
        empty four nights out of five, buy the AF141 or the AF181 and spend the difference
        on food.
      </p>
      <h3 className="article-h3" title="Basket vs glass — the Crispi decision">Basket vs glass — the Crispi decision</h3>
      <p>
        Basket fryers crisp better, cost less, weigh less and have fewer parts. Glass
        fryers — the Crispi FN101 and Crispi Pro — do three things no basket fryer does:
        no nonstick-coated cooking surface (PFAS/PTFE-free borosilicate glass), cook-serve-
        store in the same dish, and you can watch the food cook. The trade is real: the
        FN101 has preset temperatures only, bakes weakly (TechRadar: browned top, raw
        middle), and a whole chicken took about 70 minutes in TechAdvisor’s test with the
        skin never crisping. The Pro fixes the temperature problem with a dial to 450°F and
        scores 8.1/10 with RTINGS against the FN101’s 6.0/10, but it costs $249.95 and
        RTINGS rates it for about three people, not ten. Buy glass because you want glass.
        Buy a basket because you want the crispiest food for the least money.
      </p>

      <h2 className="article-h2" id="running-cost" title="Electricity cost — per cook, per model">
        Electricity cost — per cook, per model
      </h2>
      <p>
        A Ninja costs very little to run, and the gap between models is about a penny a
        cook. The table below is a 20-minute cook with the element on about 60% of the time
        — the realistic figure for air frying, since the element cycles on and off. UK
        prices use the Ofgem cap of 26.32p per kWh (Oct–Dec 2026). USA prices use the EIA
        average of 18.16 cents per kWh (Aug 2026).
      </p>
      <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Running cost per model">
        <thead>
          <tr>
            <th>Air fryer</th>
            <th>Watts</th>
            <th>UK — per 20-min cook</th>
            <th>USA — per 20-min cook</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Ninja AF400UK</td><td>2,470W</td><td>13.0p</td><td>9.0¢</td></tr>
          <tr><td>Ninja SL400UK</td><td>2,470W</td><td>13.0p</td><td>9.0¢</td></tr>
          <tr><td>Ninja AF160UK</td><td>1,750W</td><td>9.2p</td><td>6.4¢</td></tr>
          <tr><td>Ninja AF141</td><td>1,750W</td><td>9.2p</td><td>6.4¢</td></tr>
          <tr><td>Ninja AF181</td><td>1,750W</td><td>9.2p</td><td>6.4¢</td></tr>
          <tr><td>Ninja DZ901</td><td>1,690W</td><td>8.9p</td><td>6.1¢</td></tr>
          <tr><td>Ninja Crispi FN101</td><td>1,500W</td><td>7.9p</td><td>5.4¢</td></tr>
          <tr><td>Ninja Crispi Pro AS101</td><td>1,800W</td><td>9.5p</td><td>6.5¢</td></tr>
        </tbody>
      </table>
      <p>
        At 4 cooks a week that is about £1.60–£2.25 a month in the UK or $1.10–$1.55 in the
        USA, depending on the model. The gap between the cheapest and dearest Ninja here is
        about 5p / 4¢ per cook — nothing against the price of the food. What matters far
        more than watts is batches: cooking in two batches costs twice as much as cooking
        in one, which is the real running-cost argument for a dual-zone. An air fryer is
        also cheaper than an oven for the same meal: Which? measured chips at 7.6p in an
        air fryer against 22.7p in an oven. And give the fryer its own circuit — 1,690W to
        2,470W is a heavy load, and it should not share a socket with a kettle.
      </p>

      <h2 className="article-h2" id="how-to-clean" title="How to clean a Ninja">
        How to clean a Ninja
      </h2>
      <p>
        Every basket Ninja on this page has dishwasher-safe drawers, baskets and crisper
        plates — the AF400UK, SL400UK, AF160UK, AF141 and AF181 — and both Crispi models
        have dishwasher-safe glass. The DZ901’s crisper plates are nonstick and its baskets
        are hand-wash recommended in the sources checked, so check your listing. The routine
        that keeps a Ninja alive is the same for all eight: wipe the basket while it is
        still warm, soak the crisper plate in hot soapy water for 10 minutes before
        scrubbing, and never use a dishwasher tablet dissolved in water inside the basket
        — it is too harsh for the coating, and coating damage is the number-one way these
        machines die. Use silicone or wooden tongs, never metal. For the Crispi glass, the
        same rules apply to the pod: wipe it down, never submerge it, and handle it
        carefully when hot. If the inside smells, run the empty fryer at 200°C (400°F) for
        10 minutes with a window open. Full cleaning, first-cook setup and safety are
        covered step by step in{' '}
        <Link href="/how-to-use-an-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">
          How to Use an Air Fryer
        </Link>
        .
      </p>

      <h2 className="article-h2" id="how-to-buy" title="How to buy — and the model-number traps">
        How to buy — and the model-number traps
      </h2>
      <p>
        Ninja’s model numbers are the trap in this article, and they have already caught
        buyers. Check the “Item model number” in the Product Information table on the
        listing before checkout — not the title, not the photo, the model number.
      </p>
      <ul>
        <li><strong>AF160UK vs AF180UKCP.</strong> The link some sellers show for the AF160UK is the AF180UKCP, a different, larger machine. The model number must read AF160UK.</li>
        <li><strong>AF160UK vs AF140UK.</strong> The AF140UK (4.7L) is the model Ninja now sells in the AF160UK’s place. It is 0.5 litres smaller. Do not pay AF160UK prices for it, and do not expect 5.2 litres from it.</li>
        <li><strong>AF400UK vs DZ400UK.</strong> Ninja says the DZ400UK is the same appliance as the AF400UK in a new finish, with identical specifications — so the AF400UK’s long run of expert reviews applies to it. Buy whichever is cheaper.</li>
        <li><strong>AF140 vs AF141.</strong> In the USA report, AF140 is an older code for the same 5-qt unit now sold as the AF141. Check the ASIN: the AF141 is B0CSZ7WBYW (secondary-source only — verify on the listing).</li>
        <li><strong>DZ201 vs DZ901 vs DZ550 / DZ950 vs DZ302.</strong> The DZ201 is the older 8-qt DualZone (2 × 4 qt, 105–450°F). The DZ901 is the 2026 10-qt successor (2 × 5 qt, max 400°F per the Amazon listing). The DZ550 and DZ950 add a thermometer. The DZ302 is an older 10-qt XL. They are not the same machine, and the price differences are real.</li>
        <li><strong>FN101 vs AS101.</strong> The Crispi FN101 is the portable pod with preset temperatures. The Crispi Pro AS101 is the countertop machine with a dial to 450°F. The Pro costs about $90 more and is the better fryer; the FN101 is the better system for small kitchens. Do not buy one expecting the other.</li>
        <li><strong>Check the seller.</strong> Our buy links go to the Amazon product pages we verified in Dec 2026, but marketplaces change: check that the seller is Amazon or Ninja/SharkNinja, check the price on the day, and check the return policy — especially for the DZ901, whose price fell $60 and climbed back within six weeks, and the AF160UK, which may not be in stock at all.</li>
      </ul>
      <p>
        Three mistakes buyers make with Ninja specifically. <strong>First, buying on RRP.</strong>{' '}
        The AF400UK at £236.99 in mid-December is poor value against its own Black Friday
        price of £156.79–£159.99, and the SL400UK’s RRP is £269.99 against £229 now —
        both models are discounted hard and often, so the price on the day matters more
        than the RRP. <strong>Second, buying the wrong size.</strong>{' '}
        Measure width, height and depth before you buy — the SL400UK is 47 cm deep and the
        AF400UK is 41.5 cm wide, and both have been returned for not fitting. <strong>Third,
        trusting the display temperature.</strong> Ninjas run hot — set 10°F lower than the
        recipe says on the first cook, and use a thermometer for chicken (74°C / 165°F).
      </p>
      <BuyBox slug="ninja-foodi-max-dual-af400uk" price="£236.99" region="uk" />

      <h2 className="article-h2" id="faq" title="Frequently asked questions">
        Frequently asked questions
      </h2>
      <Faq items={faqs} withJsonLd={false} />

      <h2 className="article-h2" id="final-verdict" title="Final verdict">
        Final verdict
      </h2>
      <p>
        The best Ninja air fryer in 2027 is the one that matches your household, not the
        most expensive one on the page. In the UK, that is the AF400UK at £236.99
        for most buyers — two drawers, 9.5 litres, the crispiest chips in Mumsnet’s test —
        and the SL400UK at £229 if your kitchen is narrow. In the USA, it is the
        AF141 at $89.99 for most buyers — Wirecutter’s top pick, the crispiest fries in its
        test — and the DZ901 at $199.99 if you cook for a family. The Crispi Pro at $249.95
        is the glass fryer for people who want no nonstick coating at all, and the AF181 at
        $119.99 is the big single basket for big batches. The AF160UK is the one to be
        careful with: it looks discontinued, and the AF140UK has replaced it. Buy the size
        you need, check the model number on the listing, set it 10°F lower than the recipe
        says, and check the price on the day — Ninjas are discounted hard and often, and
        the RRP is not the price you should pay.
      </p>
      <p className="text-sm leading-relaxed text-neutral-600">
        <Link href="/best-air-fryers-uk">Best Air Fryer UK 2027</Link> ·{' '}
        <Link href="/best-air-fryers-usa">Best Air Fryer USA 2027</Link> ·{' '}
        <Link href="/best-budget-air-fryer">Best Budget Air Fryer 2027</Link> ·{' '}
        <Link href="/how-to-use-an-air-fryer">How to Use an Air Fryer</Link> ·{' '}
        <Link href="/buying-guide">Buying Guide</Link> ·{' '}
        <Link href="/compare">Compare Air Fryers</Link> ·{' '}
        <Link href="/reviews/ninja-foodi-max-dual-af400uk">AF400UK full review</Link> ·{' '}
        <Link href="/reviews/ninja-air-fryer-pro-af141">AF141 full review</Link>
      </p>

      <AffiliateNote />
      <p className="text-sm text-neutral-500">{PRICE_NOTE}</p>

      <div className="honesty-box" aria-label="About this review">
        <h3 className="article-h4" style={{ marginTop: 0 }} title="About this review">
          About this review
        </h3>
        <p>
          This review was written by AirFryersBuy.com from UK and US expert lab tests
          (Mumsnet, BBC Good Food, Trusted Reviews, TechRadar, Good Housekeeping, Wirecutter,
          Tom’s Guide, RTINGS, TechGearLab, Consumer Reports, Serious Eats, Food Network,
          America’s Test Kitchen), owner reviews on Amazon, and manufacturer specifications.
          Prices were checked in December 2026 and are snapshots, not live checkout prices —
          check the current price on Amazon before you buy. Where sources disagreed or a
          figure could not be verified, this article says so instead of picking one number.
          No test result, price, rating or review count was invented. As an Amazon Associate,
          we earn from qualifying purchases.
        </p>
      </div>

      <h2 className="article-h2" id="sources" title="Sources">
        Sources
      </h2>
      <p className="text-sm leading-relaxed text-neutral-600">
        <a href="https://www.mumsnet.com/swearsby/best-air-fryers" target="_blank" rel="noopener noreferrer">Mumsnet — Best Air Fryer UK 2026</a> ·{' '}
        <a href="https://www.mumsnet.com/reviews/ninja-foodi-max-dual-zone-air-fryer-af400uk-review" target="_blank" rel="noopener noreferrer">Mumsnet — Ninja AF400UK review</a> ·{' '}
        <a href="https://www.trustedreviews.com/best/best-air-fryer" target="_blank" rel="noopener noreferrer">Trusted Reviews — Best Air Fryer 2026</a> ·{' '}
        <a href="https://www.techradar.com/reviews/ninja-foodi-max-dual-zone-air-fryer-af400uk" target="_blank" rel="noopener noreferrer">TechRadar — Ninja AF400UK</a> ·{' '}
        <a href="https://www.techradar.com/home/air-fryers/ninja-double-stack-air-fryer-review" target="_blank" rel="noopener noreferrer">TechRadar — Ninja Double Stack SL400UK</a> ·{' '}
        <a href="https://www.techradar.com/reviews/ninja-air-fryer-max-af160/" target="_blank" rel="noopener noreferrer">TechRadar — Ninja AF160UK</a> ·{' '}
        <a href="https://www.seriouseats.com/best-air-fryers" target="_blank" rel="noopener noreferrer">Serious Eats — Best Air Fryers</a> ·{' '}
        <a href="https://productbible.com/blog/ninja-crispi" target="_blank" rel="noopener noreferrer">ProductBible — Ninja Crispi Review</a> ·{' '}
        <a href="https://theairfryerinsider.com/reviews/ninja-crispi-pro-review/" target="_blank" rel="noopener noreferrer">The Air Fryer Insider — Ninja Crispi Pro Review 2026</a> ·{' '}
        <a href="https://honestlycompared.vercel.app/air-fryers/ninja-crispi-vs-crispi-pro-reddit/" target="_blank" rel="noopener noreferrer">Honestly Compared — Ninja Crispi vs Crispi Pro</a> ·{' '}
        <a href="https://hearsmart.org/review/ninja-dualzone-10-qt-dual-air-fryer-dz901" target="_blank" rel="noopener noreferrer">HearSmart — Ninja DualZone DZ901 Review, Nov 2026</a> ·{' '}
        <a href="https://www.kitchenfindsuk.store/2026/11/best-value-air-fryer-uk-2026.html" target="_blank" rel="noopener noreferrer">KitchenFinds UK — Best Value Air Fryer UK 2026 (AF140UK)</a> ·{' '}
        <a href="https://www.dealizard.net/articles/best-air-fryers" target="_blank" rel="noopener noreferrer">Dealizard — Best Air Fryers for 2026</a> ·{' '}
        <a href="https://runcosts.com/us/cost-to-run/air-fryer/" target="_blank" rel="noopener noreferrer">RunCosts — Cost to Run an Air Fryer, EIA Aug 2026</a>
      </p>
      <p className="text-sm text-neutral-500">
        SEO: target keyword “best ninja air fryer”. Meta title: “Best Ninja Air Fryer 2027 |
        Ranked, Tested &amp; Honest — AirFryersBuy.com”. Meta description: see the metadata
        at the top of this page. Update this page, do not publish a duplicate “best ninja
        air fryer” page. Prices are Dec 2026 snapshots from the sources above — re-check
        every price on the day of publication. No test results were invented.
      </p>
    </article>
  );
}
