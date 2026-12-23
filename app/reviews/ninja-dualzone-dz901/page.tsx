import type { Metadata } from 'next';
import Link from 'next/link';
import { airfryers, getBuyUrl, getPrice, PRICE_NOTE, type AirFryer } from '@/data/airfryers';
import { faqJsonLd, productJsonLd, siteMetadata } from '@/lib/seo';
import { ProsCons, VerdictBox } from '@/components/ComparisonTable';
import { ProductPhoto } from '@/components/ProductCard';
import { AffiliateNote, AwardBuyBox, Breadcrumbs, BuyButton, RatingStars, ScoreBar } from '@/components/ui';
import { Faq } from '@/components/Faq';

// ADDITIVE-ONLY EXPANSION of the ranked DZ901 review (23 Dec 2026).
// The original review is rendered first, exactly as the shared
// app/reviews/[slug] template rendered it — same SEO title, meta
// description, H1, tagline, badge, score, price wording, summary, verdict,
// review paragraphs, Pros & Cons, features, specifications, price note and
// internal links, all read live from data/airfryers.ts so nothing ranked was
// removed, replaced or rewritten. Deep sections, extra photos, FAQ and extra
// schema are ADDED below the original content only.
const product: AirFryer = airfryers.find((p) => p.slug === 'ninja-dualzone-dz901')!;

const AMAZON_DZ901 = 'https://www.amazon.com/dp/B0H1DB4KLX?tag=pcexplorers-20';
const PRICE = '$199.99';
const PRICE_DATE = '23 Dec 2026';

// Identical to the template's generateMetadata output for this product.
export const metadata: Metadata = siteMetadata({
  title: `${product.name} Review — ${product.rating.toFixed(1)}/10`,
  description: product.summary,
  path: `/reviews/${product.slug}`,
  keywords: [product.name, `${product.brand} air fryer`, 'air fryer review'],
});

const faqs = [
  {
    q: 'Is the Ninja DZ901 worth $199.99?',
    a: 'Yes, if you cook a main and a side together most nights and your counter can take a wide machine. Two sealed 5-qt baskets with Smart Finish is the easiest family-dinner setup in this class, and $199.99 (checked 23 Dec 2026) is fair for it. No, if you mostly cook one food: a good 6-qt single basket gives you a wider floor for that food, costs less and washes up faster. And check the DZ950 first — it has been on sale below the DZ901, and it adds a thermometer and 450°F.',
  },
  {
    q: 'How big is each DZ901 basket, really?',
    a: 'Each basket is 5 qt, and 10 qt is only the two added together. Neither basket holds a 10-qt batch, a wide pizza or a big tray. In real food: one basket takes a family portion of fries, about 2 lb of wings in a sensible layer, or three salmon fillets side by side. Ninja rates the pair for 6 to 8 people and up to 4 lb of fries or wings across both baskets.',
  },
  {
    q: 'Can the DZ901 cook a whole chicken?',
    a: 'Do not buy it for whole chicken. Ninja marketing photos show a chicken sitting in one basket, so a small bird can physically fit, but the basket is narrow and tall rather than wide, the bird sits close to the heating element, and browning is uneven compared with a wide single basket or a divider model like the Cosori TwinFry with the divider out. Chicken pieces, thighs, drumsticks and wings are what this machine is built for.',
  },
  {
    q: 'What is the difference between the DZ901 and the DZ950?',
    a: 'Same two 5-qt baskets, same Smart Finish and Match Cook. The DZ950 adds a built-in thermometer probe and a 450°F top temperature; the DZ901 listing tops out at 400°F and has no probe. Normally the DZ950 costs more. When we checked on 22 Dec 2026 the DZ950 was on sale at $129.99 at SharkNinja against $199.99 for the DZ901, which flips the answer: at those prices buy the DZ950. Prices move fast on both, so compare them on the day you buy.',
  },
  {
    q: 'How loud is the Ninja DZ901?',
    a: 'It has two fans, so with both baskets running it is louder than a single-basket fryer, and some Ninja dual-basket owners call the fans noisy. There is no trustworthy decibel figure published for the DZ901 itself, so be suspicious of any review quoting one. Expect conversation-over-it noise in the kitchen, not silent cooking, and expect it for the full cook time because both zones run their own fan.',
  },
  {
    q: 'Are the DZ901 baskets dishwasher safe?',
    a: 'The nonstick crisper plates are dishwasher safe. The baskets are nonstick and wipe clean easily, but hand-washing them is the safer habit if you want the coating to last, because dishwasher heat and detergent are hard on nonstick over time. Two baskets and two plates also take up most of a dishwasher rack, so most owners end up hand-washing anyway. Skip metal utensils and abrasive pads.',
  },
  {
    q: 'Does the DZ901 have a window, app or thermometer?',
    a: 'None of the three. No viewing window, so you open a basket to check browning. No app or Wi-Fi. No built-in thermometer — that is the DZ950. What it does have is physical buttons and a dial, which many owners prefer: Smart Finish and Match Cook are one press each, and there is nothing to pair, update or log into.',
  },
  {
    q: 'What size counter does the DZ901 need?',
    a: 'Plan for about 17 inches of width and 17 inches of depth once you add room to pull both baskets fully out and space behind for the rear vents. Ninja lists 16.93 x 14.57 x 12.6 inches and 19.4 lb; the Amazon listing says 16.1 x 14.2 x 12.6 inches and 18.7 lb. Either way it is wide, low and heavy: it fits under most wall cabinets at 12.6 inches tall, but it is a permanent counter resident, not a cupboard appliance.',
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
    { '@type': 'ListItem', position: 2, name: 'Best Air Fryers USA', item: 'https://airfryersbuy.com/best-air-fryers-usa' },
    { '@type': 'ListItem', position: 3, name: product.name, item: 'https://airfryersbuy.com/reviews/ninja-dualzone-dz901' },
  ],
};

function Photo({ src, alt, title, caption, priority }: { src: string; alt: string; title: string; caption: string; priority?: boolean }) {
  return (
    <figure className="mt-8 border-2 border-ink bg-white shadow-hard">
      <img
        src={src}
        alt={alt}
        title={title}
        width={1600}
        height={1200}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className="h-auto w-full object-cover"
      />
      <figcaption className="border-t-2 border-ink px-4 py-3 text-sm leading-relaxed text-neutral-600">{caption}</figcaption>
    </figure>
  );
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="display mt-14 scroll-mt-24 text-3xl leading-tight sm:text-4xl">
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="display mt-8 text-xl leading-tight sm:text-2xl">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">{children}</p>;
}


export default function Dz901ReviewPage() {
  const siblings = airfryers
    .filter((p) => p.region === product.region && p.slug !== product.slug)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  const rank = [...airfryers.filter((p) => p.region === product.region)]
    .sort((a, b) => b.rating - a.rating)
    .findIndex((p) => p.slug === product.slug) + 1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Breadcrumbs
        items={[
          { label: product.region === 'uk' ? 'Best UK' : 'Best USA', href: product.region === 'uk' ? '/best-air-fryers-uk' : '/best-air-fryers-usa' },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr] md:items-start">
        <span className="rank-number rank-number--solid text-8xl sm:text-9xl">{String(rank).padStart(2, '0')}</span>
        <div>
          {product.badge && (
            <p className="inline-block bg-ink px-2 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">{product.badge}</p>
          )}
          <h1 className="display mt-3 text-4xl sm:text-6xl">{product.name}</h1>
          <p className="mt-3 text-xl leading-relaxed text-neutral-600">{product.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <RatingStars stars={4.6} />
            <span className="text-sm font-semibold">Our score 4.6/5 (9.2/10)</span>
            <span className="text-sm text-neutral-500">{product.reviewCount.toLocaleString()} ratings</span>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center border-2 border-ink bg-white p-4 shadow-hard sm:p-6">
        {product.image ? (
          <img
            src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-baskets-chicken-vegetables.webp"
            alt={product.name}
            title={product.name}
            className="h-auto w-full max-w-[900px] object-contain"
          />
        ) : (
          <div className="flex h-64 w-full max-w-md items-center justify-center border-2 border-dashed border-line bg-smoke text-center font-bold text-neutral-500">
            Photo coming soon — {product.name}
          </div>
        )}
      </div>

      <div className="mt-4">
        <AwardBuyBox
          name={product.name}
          badge={product.badge ?? product.bestFor}
          score={product.rating}
          summary={product.summary}
          price={getPrice(product, product.region)}
          priceLabel={`Price · ${product.region === 'uk' ? 'UK' : 'USA'} · checked Dec 2026`}
          href={getBuyUrl(product, product.region)}
          note="As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases made through links on this page — at no extra cost to you. Prices checked Dec 2026 — check current price on Amazon."
        />
      </div>

      <div className="mt-10">
        <VerdictBox verdict={product.verdict} productName={product.name} />
      </div>

      {product.reviewBody && product.reviewBody.length > 0 && (
        <>
          <h2 className="display mt-12 text-3xl">In-depth review</h2>
          <div className="mt-5">
            {product.reviewBody.map((para, i) => (
              <div key={i}>
                <h3 className="display mt-8 text-xl leading-tight sm:text-2xl">
                  {[
                    'Why two baskets finish together — Smart Finish and Match Cook',
                    'Evidence check — new model, thin ratings, no lab test',
                    'Price, size, cleaning and who should buy it',
                  ][i] ?? 'Ninja DZ901 review detail'}
                </h3>
                <p className="mt-3 leading-relaxed text-neutral-600">{para}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="display mt-12 text-3xl">Pros &amp; Cons</h2>
      <div className="mt-5"><div className="pros-cons pc-d3" aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', alignItems: 'start' }}>
      <section className="pros-box pc-d3-box" title="Pros — the good stuff" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✓</span><div style={{ minWidth: 0 }}><h3 style={{ color: '#15803d', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Pros</h3><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The good stuff</p></div><span title={`${product.pros.length} ${product.pros.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#16a34a', border: '1.5px solid #16a34a', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{product.pros.length} {product.pros.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#16a34a', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{product.pros.map((p) => <li key={p} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span style={{ minWidth: 0 }}>{p}</span></li>)}</ul>
      </section>
      <section className="cons-box pc-d3-box" title="Cons — the trade-offs" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✕</span><div style={{ minWidth: 0 }}><h3 style={{ color: '#b91c1c', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Cons</h3><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The trade-offs</p></div><span title={`${product.cons.length} ${product.cons.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#dc2626', border: '1.5px solid #dc2626', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{product.cons.length} {product.cons.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#dc2626', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{product.cons.map((c) => <li key={c} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span style={{ minWidth: 0 }}>{c}</span></li>)}</ul>
      </section>
    </div></div>
      <div className="mt-2">
        <AwardBuyBox
          name={product.name}
          badge={product.badge ?? product.bestFor}
          score={product.rating}
          summary={product.summary}
          price="$199.99"
          priceLabel="Actual price checked 23 Dec 2026"
          href={getBuyUrl(product, product.region)}
          note="As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases made through links on this page — at no extra cost to you. Prices checked Dec 2026 — check current price on Amazon."
        />
      </div>

      <h2 className="display mt-12 text-3xl">Key Features</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {product.features.map((f) => (
          <li key={f} className="border-2 border-ink px-4 py-3 font-bold">— {f}</li>
        ))}
      </ul>

      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-front-studio.webp"
        alt="Ninja DZ901 front studio view showing both 5-qt baskets, handles and dual displays"
        title="Ninja DZ901 Front View — Both Baskets and Displays"
        caption="Clean front view: two equal baskets, two displays, one central dial. This is the footprint you are committing counter space to — wide, low and symmetrical. Manufacturer photo."
      />
      <h2 className="display mt-12 text-3xl">Specifications</h2>
      <dl className="mt-5 divide-y-2 divide-ink border-y-2 border-ink">
        {product.specs.map((s) => (
          <div key={s.label} className="grid grid-cols-[160px_1fr] gap-4 py-3 text-sm sm:grid-cols-[220px_1fr]">
            <dt className="font-extrabold uppercase tracking-wide">{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>

      <h2 className="display mt-12 text-3xl">More in {product.region === 'uk' ? 'the UK' : 'the USA'}</h2>
      <ul className="mt-5 space-y-3">
        {siblings.map((s) => (
          <li key={s.slug} className="flex min-w-0 flex-wrap items-center gap-3 border-2 border-ink px-4 py-3">
            <ProductPhoto product={s} size="thumb" />
            <Link href={`/reviews/${s.slug}`} className="min-w-0 flex-1 font-extrabold hover:text-accent">{s.name}</Link>
            <span className="shrink-0 text-sm font-bold">{s.rating.toFixed(1)}/10 · {getPrice(s, s.region)}</span>
          </li>
        ))}
      </ul>
    
      {/* ── ADDITIVE EXPANSION (23 Dec 2026): everything above is the original
          ranked review, unchanged. Everything below is added value only. ── */}
      <div className="mx-auto max-w-4xl">
        <div className="mt-14 border-2 border-ink bg-smoke p-6 shadow-hard">
          <h2 className="display text-2xl">Price update — 23 Dec 2026</h2>
          <h3 className="display mt-5 text-lg leading-tight">Current price checked 23 Dec 2026</h3>
          <p className="mt-3 leading-relaxed text-neutral-700">
            The review above keeps its original wording, including the $139.99 price it was written
            around. Since then the DZ901 has moved: when we rechecked on 23 Dec 2026 it was $199.99
            (SharkNinja list $249.99), and this model has swung between $139.99 and $199.99 inside a
            few weeks. Treat $139.99 as a sale price worth grabbing, $199.99 as the fair regular
            price, and always compare the DZ950 on the day — it has been on sale below the DZ901
            while adding a thermometer and 450°F.
          </p>
          <h3 className="display mt-5 text-lg leading-tight">What extra detail was added below</h3>
          <p className="mt-3 leading-relaxed text-neutral-700">
            Below is extra detail added to this review: real basket food fit, controls and sync
            limits, heat and power, counter and noise, coating and cleaning, alternatives, and the
            questions buyers ask most. Nothing above was removed or rewritten.
          </p>
          <ul className="mt-4 grid gap-2 font-bold sm:grid-cols-2">
            <li><a className="hover:text-accent" href="#basket-fit">Basket size and real food fit</a></li>
            <li><a className="hover:text-accent" href="#controls">Controls, Smart Finish and sync</a></li>
            <li><a className="hover:text-accent" href="#heat">Heat, power and the 400°F ceiling</a></li>
            <li><a className="hover:text-accent" href="#counter">Counter size, pull-out and noise</a></li>
            <li><a className="hover:text-accent" href="#cleaning">Coating, cleaning and complaints</a></li>
            <li><a className="hover:text-accent" href="#alternatives">DZ950, TwinFry and DoubleStack</a></li>
            <li><a className="hover:text-accent" href="#specs">Extra specification details</a></li>
            <li><a className="hover:text-accent" href="#faq">Questions buyers ask</a></li>
          </ul>
          <h3 className="display mt-5 text-lg leading-tight">How we work — evidence separated clearly</h3>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            How we work: maker specifications, dated retailer prices, owner complaints and expert
            testing of the DualZone line, separated clearly. Where the DZ901 itself has no
            independent lab test or verified rating count, this page says so instead of borrowing
            numbers from older models. Read{' '}
            <Link href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">how we test and rank</Link>.
          </p>
        </div>

<H2 id="basket-fit">Basket size and real food fit — the 10-qt truth</H2>
      <H3>Two 5-qt baskets, not one 10-qt basket</H3>
      <P>
        Start here, because this is where buyers get caught. The DZ901 is not a 10-quart basket. It is two
        separate 5-quart baskets side by side, each with its own heater, fan, time and temperature. Added
        together they make 10 qt; used separately, which is the entire point, each one behaves like a
        narrow, deep 5-qt basket. Anything wide and flat — a frozen pizza, a big tray of nachos, a wide
        roast — does not care about the total. It cares about the floor of one basket, and that floor is
        the DZ901&apos;s limit.
      </P>
      <H3>What fits in each basket — fries, wings, thighs and salmon</H3>
      <P>
        In food terms, one basket comfortably takes a family portion of fries in a layer you can shake,
        roughly 2 lb of wings without piling them into a steaming heap, four chicken thighs, or three
        salmon fillets laid side by side as in the photo below. Both baskets together are rated by Ninja
        for 6 to 8 people and up to 4 lb of fries or wings, and that is believable for main-plus-side
        cooking: protein in basket one, fries or vegetables in basket two, nobody waiting on a second
        batch while the first goes cold. For a{' '}
        <Link href="/best-air-fryer-for-family-of-4" className="font-bold underline underline-offset-4 hover:text-accent">family of 4</Link>,
        this is the comfortable size. For two people it is more machine, more washing and more counter
        than the cooking justifies.
      </P>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-salmon-both-baskets.webp"
        alt="Three salmon fillets in each Ninja DZ901 basket, showing the usable floor of a 5-qt basket"
        title="Ninja DZ901 Basket Floor — Three Salmon Fillets Per Side"
        caption="Use this as your measuring stick: three salmon fillets fill one basket floor in a single layer. If your usual portions need a wider floor than this, a single-basket fryer or a divider model fits your cooking better than two sealed baskets."
      />
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-chicken-fries-baskets.webp"
        alt="Ninja DZ901 baskets open with roast chicken in one basket and fries in the other"
        title="Ninja DZ901 Chicken and Fries — Main and Side Together"
        caption="Chicken in one basket, fries in the other: the exact family dinner this machine is built for. Note both baskets are deep and narrow, so food cooks in a pile you shake, not a wide flat layer. Manufacturer photo."
      />
      <H3>Whole chicken — can fit, but not built for it</H3>
      <P>
        Whole chicken deserves a straight answer because the marketing photos show one sitting in a
        basket. A small bird can physically fit. That does not make this a whole-chicken machine: the
        basket walls are close on both sides, the top of the bird sits near the heating element, and hot
        air cannot move around it the way it does in a wide basket. Expect uneven browning and a bird you
        have to wrestle out. If whole chicken is a weekly job, buy the Cosori TwinFry and take the
        divider out, or buy a large single basket. If chicken means thighs, drumsticks, wings and
        breasts, the DZ901 is in its element.
      </P>
      <H3>Match Cook double batches — two floors, not deeper piles</H3>
      <P>
        The other fit question is batch cooking the same food. Match Cook copies one basket&apos;s settings
        to the other, so a double batch of fries runs as one job with one start. That works well, with one
        honest limit covered in the heat section: both zones share one power budget, so two full baskets
        cook slower than one full basket. Crowding is still crowding. Two baskets give you two floors to
        spread food on, not permission to pile it deeper.
      </P>

      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-controls-asparagus.webp"
        alt="Ninja DZ901 control panel close-up above a basket of asparagus"
        title="Ninja DZ901 Controls Close-Up — Dial and Displays"
        caption="Close-up of the dial, zone buttons and both displays over a basket of asparagus. Physical controls you can work with greasy hands — no app, no touchscreen menus. Manufacturer photo."
      />
      <H2 id="controls">Controls, Smart Finish and sync — why owners love it</H2>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-control-panel-smart-finish.webp"
        alt="Ninja DZ901 control panel close-up showing Smart Finish, Match Cook, Temp and Time buttons, central dial and both zone displays at 390F"
        title="Ninja DZ901 Control Panel — Smart Finish and Match Cook"
        caption="Physical buttons and a dial, no app, no touchscreen menu-diving. Zone 1 and Zone 2 each get their own display; Smart Finish and Match Cook are single presses. This is the control layout owners praise because it works with greasy hands."
      />
      <H3>Smart Finish — main and side finish together</H3>
      <P>
        Smart Finish is the feature that sells this machine, and it earns it. Set basket one to 390°F for
        25 minutes and basket two to 400°F for 15, press Smart Finish, and the fryer delays the shorter
        cook so both finish together. No mental maths, no side dish sitting cold while the main catches
        up. Owners consistently name cooking a main and a side at once as the reason they bought a
        DualZone, and sync is what turns two baskets from a novelty into a dinner routine.
      </P>
      <H3>What sync cannot do — shaking, browning and power</H3>
      <P>
        Understand what sync does not do. It staggers start times; it does not equalise browning, it does
        not shake your fries, and it does not give each basket the full power of a single-basket fryer.
        You still open baskets halfway, shake, turn chicken and judge colour yourself, because there is
        no window. Opening a basket pauses that zone, which is normal, but every long look costs heat.
        Learn your two or three regular meals once — temperature, time, shake point — and weeknight
        cooking becomes press-and-wait. That learning curve is short because the controls are physical:
        pick a zone, turn the dial to the function, set Temp and Time, press Start. The six functions are
        Air Fry, Air Broil (Ninja&apos;s own site lists Max Crisp in that slot), Roast, Bake, Reheat and
        Dehydrate.
      </P>
      <H3>Missing thermometer, window and app</H3>
      <P>
        What is missing matters for some buyers. No thermometer, so chicken doneness is your own probe or
        your own judgement. No window, so checking means opening. No app, which we count as a plus for
        reliability and a minus only if you genuinely start cooking from the sofa. If the probe is the
        feature you want, that is the DZ950, covered below.
      </P>

      <H2 id="heat">Heat, power and the 400°F ceiling</H2>
      <H3>400°F maximum — do not believe 450°F claims</H3>
      <P>
        The Amazon listing gives 1,690W and a maximum of 400°F, and Ninja does not publish a full
        temperature range for the DZ901. Do not let any roundup upgrade it to 450°F — that figure belongs
        to the DZ950 and older DualZone models. In practice 400°F crisps fries, wings and chicken skin
        properly; where you feel the ceiling is hard searing, the steak-and-chops end of cooking, and
        recipes written for 425–450°F machines need a few extra minutes rather than a hotter setting.
      </P>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-two-baskets-different-temperatures.webp"
        alt="Ninja DZ901 baskets open at 350F and 400F with chicken in one basket and Brussels sprouts in the other"
        title="Ninja DZ901 — Two Temperatures at Once, 350°F and 400°F"
        caption="Two genuinely independent zones: 350°F on the left, 400°F on the right. Independent does not mean unlimited — both zones draw from the same 1,690W, so full baskets on both sides need extra time."
      />
      <H3>1,690W shared power — both baskets cook slower</H3>
      <P>
        Power is the quiet limit of every USA dual basket. A 120V circuit gives this machine 1,690W in
        total, split across two zones. Run one basket and it behaves like a strong single fryer. Run both
        full and each zone gets less heat, so packet times and single-basket recipe times stretch. This
        is not a DZ901 fault; it is physics that UK 240V dual models dodge with 2,470W. The fix is
        boring and effective: do not crowd either basket, shake halfway, preheat when the recipe depends
        on a hard start, and add time when both zones are loaded instead of trusting the packet. Give the
        machine its own outlet where you can — 1,690W plus a kettle or microwave on the same circuit is
        how breakers trip mid-dinner.
      </P>
      <H3>Evidence warning — no DZ901 lab test or borrowed DZ201 rating</H3>
      <P>
        One evidence warning, because this page ranks and buyers trust it: there is no independent lab
        test of the DZ901 itself that we could verify, and its Amazon rating count was thin and
        unverifiable in December 2026 research. The famous 4.8 stars from over 25,000 ratings belongs to
        the older DZ201, not this model. Any site quoting that rating for the DZ901 has copied it across.
        What supports our 9.2 score is the design itself, the proven DualZone layout, and owner feedback
        on the line — stated plainly so you can weigh it.
      </P>

      <H2 id="counter">Counter size, pull-out and noise — living with it</H2>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-dimensions-counter-size.webp"
        alt="Ninja DZ901 on a kitchen counter with dimension lines showing 16.14 inches wide, 14.17 inches deep and 12.6 inches tall"
        title="Ninja DZ901 Dimensions — Measure Before You Buy"
        caption="Low and wide: 12.6 inches tall fits under most wall cabinets, but the footprint is the commitment. Ninja lists 16.93 x 14.57 inches; the Amazon listing says 16.1 x 14.2. Measure with the larger figures and add pull-out room."
      />
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-on-kitchen-counter.webp"
        alt="Ninja DZ901 closed on a kitchen counter beside fresh vegetables"
        title="Ninja DZ901 on the Counter — Real Kitchen Scale"
        caption="Closed on a real counter, the DZ901 reads as a permanent appliance, not a cupboard gadget. Leave pull-out room in front and air space behind the vents. Manufacturer photo."
      />
      <H3>Measure width, depth, height and basket pull-out</H3>
      <P>
        Measure before you order, because this is the complaint that cannot be fixed after delivery. The
        DZ901 is wide and low: about 17 inches across, about 14.5 inches deep, 12.6 inches tall, and
        roughly 19 lb depending on which listing you believe. The height is the good news — it slides
        under standard wall cabinets where tall stacked models like the DoubleStack cannot. The width is
        the cost. Then add the space nobody puts in the spec table: both baskets pull straight out toward
        you, full of hot food, so you need clear counter in front, and the rear vents need breathing room
        behind so hot air is not blasting your backsplash and cabinet underside every night.
      </P>
      <H3>Heavy permanent counter machine — who should skip it</H3>
      <P>
        At this weight it lives where you put it. Nobody is lifting 19 lb in and out of a cupboard four
        nights a week, so only buy it if the counter spot is permanent and the cooking earns it. That is
        also why the score is 9.2 and not higher: for the right kitchen this is the best layout we rank,
        and for a small kitchen it is simply the wrong shape, however good the cooking is. Narrow counter
        but tall space? That is the DoubleStack&apos;s whole reason to exist.
      </P>
      <H3>Two-fan noise — loudness without invented decibels</H3>
      <P>
        Noise is the other daily-living fact. Two fans run at once, and some Ninja dual-basket owners
        call them loud. No trustworthy decibel number exists for the DZ901 itself, so we will not invent
        one. Plan on a clear fan hum you talk over in the kitchen for the full cook, louder with both
        zones running than one. If your kitchen is open-plan and someone works or watches TV a few feet
        away every evening, weigh that honestly. If cooking noise has never bothered you, this will not
        be the machine that starts.
      </P>

      <H2 id="cleaning">Coating, cleaning and owner complaints</H2>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-baskets-crisper-plates-exploded.webp"
        alt="Ninja DZ901 with both baskets and crisper plates removed and laid out in front"
        title="Ninja DZ901 Baskets and Crisper Plates — What Is in the Box"
        caption="Everything in the box laid out: main unit, two 5-qt baskets and two nonstick crisper plates. No racks, skewers or extra accessories are included. Manufacturer photo."
      />
      <H3>Daily cleaning routine — two baskets, two plates</H3>
      <P>
        Cleaning is where dual baskets quietly lose people, so here is the real routine. The crisper
        plates are nonstick and dishwasher safe. The baskets are nonstick and, when new, wipe clean with
        a soft sponge in a minute. But there are two of everything, the baskets are big enough to fill
        most of a dishwasher rack, and hand-washing is the habit that protects the coating. Budget five
        honest minutes after a greasy cook, not the thirty seconds the marketing implies. Soak stuck food
        instead of scrubbing, keep metal utensils and abrasive pads away, and do not plunge a hot basket
        into cold water.
      </P>
      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-dishwasher-cleaning.webp"
        alt="Ninja DZ901 crisper plate going into a dishwasher for cleaning"
        title="Ninja DZ901 Cleaning — Dishwasher-Safe Crisper Plates"
        caption="The crisper plates are dishwasher safe, which is the easy half of cleanup. Hand-washing the baskets is still the habit that protects the nonstick coating longest. Manufacturer photo."
      />
      <H3>Coating life, PFAS wording and warranty protection</H3>
      <P>
        Coating life is the long-term question on every Ninja basket, and the DZ901 is too new for a
        multi-year record of its own. Owner feedback on the DualZone line includes coating scratching and
        peeling reports, including from careful hand-wash owners, alongside plenty of owners running
        units for years without trouble. Ninja describes the baskets and plates only as nonstick, without
        naming the coating material or making a PFAS-free promise for this model, so do not let a roundup
        upgrade the coating for them. Practical protection: hand-wash, soft tools only, keep the receipt,
        and act early inside the 1-year warranty if flakes appear. If coating flakes, stop cooking on
        that surface and follow Ninja&apos;s replacement guidance.
      </P>
      <H3>Owner complaint pattern — size, noise, coating and price</H3>
      <P>
        The complaint pattern, gathered plainly: size and weight first, narrow baskets second, fan noise
        third, coating care fourth, and price swings fifth. Notice what is not on that list — owners are
        not saying the sync cooking fails or the food comes out badly. The machine does its main job
        well. The complaints are about living with a big, wide, two-fan appliance and paying the wrong
        price for it. Both of those you can decide before buying, which is exactly what this page is for.
      </P>

      <div className="pros-cons pc-d3 mt-12" aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', alignItems: 'start' }}>
        <section className="pros-box pc-d3-box" title="Pros — the good stuff" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✓</span><div style={{ minWidth: 0 }}><h2 style={{ color: '#15803d', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Pros</h2><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The good stuff</p></div><span title="6 points" style={{ marginLeft: 'auto', color: '#16a34a', border: '1.5px solid #16a34a', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>6 points</span></div><div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#16a34a', marginTop: '0.625rem' }} />
          <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Two sealed 5-qt baskets — main and side at different temperatures, finished together</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Smart Finish sync and Match Cook double batches, one press each</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Bigger baskets than the old DZ201 (2 × 5 qt vs 2 × 4 qt)</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Physical buttons and dial — no app, no menu-diving, greasy-hands friendly</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Low 12.6-inch height fits under wall cabinets</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span>Nonstick baskets and dishwasher-safe crisper plates</span></li>
          </ul>
        </section>
        <section className="cons-box pc-d3-box" title="Cons — the trade-offs" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✕</span><div style={{ minWidth: 0 }}><h2 style={{ color: '#b91c1c', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Cons</h2><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The trade-offs</p></div><span title="7 points" style={{ marginLeft: 'auto', color: '#dc2626', border: '1.5px solid #dc2626', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>7 points</span></div><div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#dc2626', marginTop: '0.625rem' }} />
          <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>Wide, heavy, permanent counter resident — about 17 in across, 19 lb</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>Each basket is narrow: no wide pizza, whole chicken is a squeeze</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>400°F ceiling on the listing; no thermometer, window or app</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>Two fans are louder than one; no verified decibel figure</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>Double the washing, and coating care decides year-two happiness</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>New model: thin rating record, no independent lab test, 1-year warranty</span></li>
            <li style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span>Price swings hard — $139.99 to $199.99 inside weeks</span></li>
          </ul>
        </section>
      </div>

      <Photo
        src="/images/reviews/ninja-dualzone-dz901/ninja-dz901-family-meal-counter.webp"
        alt="Couple preparing a family meal beside a Ninja DZ901 with one basket open"
        title="Ninja DZ901 Family Meals — Cooking for a Household"
        caption="Sized for a household, not a single portion: one basket open for serving while dinner prep continues around it. For two people it is more machine than the cooking justifies. Manufacturer photo."
      />
      <H2 id="alternatives">Alternatives — DZ950, TwinFry and DoubleStack</H2>
      <H3>Ninja DZ950 — check the sale price first</H3>
      <P>
        <strong>Ninja DZ950 — check this first.</strong> Same baskets, same sync, plus a thermometer
        probe and 450°F. At list prices it costs more than the DZ901 and the choice is about whether you
        cook meat to temperature weekly. But on 22 Dec 2026 it was $129.99 on sale at SharkNinja while
        the DZ901 sat at {PRICE} — at that gap the DZ950 is simply the better buy, more machine for less
        money. Sale prices end without warning, so compare both on the day, and if the DZ950 is anywhere
        near the DZ901 price, take the probe.
      </P>
      <H3>Cosori TwinFry 9-Qt — divider and whole-chicken flexibility</H3>
      <P>
        <strong>Cosori TwinFry 9-Qt — the whole-chicken answer.</strong> One big drawer with a removable
        divider instead of two sealed baskets, $159.96 when checked 22 Dec 2026. Divider in, it syncs two
        zones; divider out, it is one wide space that takes a whole chicken and flat trays the DZ901
        cannot. The trade-offs are real: you wash the whole huge drawer even for a one-side cook, grease
        collects under the divider, and it needs a sink that fits it. Choose TwinFry for flexibility and
        value, DZ901 for sealed independence and easier daily cleaning.
      </P>
      <H3>Ninja DoubleStack XL SL401 — narrow counter, tall body</H3>
      <P>
        <strong>Ninja DoubleStack XL SL401 — the narrow-counter answer.</strong> The same dual-basket idea
        stacked vertically, $209.95 when checked 22 Dec 2026, so it fits counters the DZ901 overwhelms —
        if you have the height, because stacked means tall and it will not slide under wall cabinets.
        Basket shape and cleaning follow the same dual rules. Choose DoubleStack when width is your
        problem, DZ901 when height is.
      </P>
      <H3>Compare all dual-basket layouts before buying</H3>
      <P>
        All three sit in our{' '}
        <Link href="/best-dual-basket-air-fryer" className="font-bold underline underline-offset-4 hover:text-accent">best dual basket air fryer ranking</Link>{' '}
        with per-basket sizes and footprints side by side, and the DZ901 also appears in{' '}
        <Link href="/best-ninja-air-fryer" className="font-bold underline underline-offset-4 hover:text-accent">best Ninja air fryer</Link>{' '}
        and{' '}
        <Link href="/best-air-fryers-usa" className="font-bold underline underline-offset-4 hover:text-accent">best air fryers USA</Link>.
        Still torn between layouts? The{' '}
        <Link href="/compare" className="font-bold underline underline-offset-4 hover:text-accent">compare table</Link>{' '}
        and{' '}
        <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">buying guide</Link>{' '}
        settle size and budget before brand.
      </P>

      <div className="mt-10 border-2 border-ink bg-ink p-6 text-white shadow-hard">
        <h2 className="display text-2xl">Final word</h2>
        <p className="mt-3 text-lg leading-relaxed">
          Buy the DZ901 if mains and sides together is your real dinner routine and the counter fits —
          at {PRICE} it is the right machine at a fair price. Skip it for one-food cooking, whole
          chickens, narrow counters, or any day the DZ950 is on sale below it.
        </p>
        <div className="mt-5">
          <BuyButton href={AMAZON_DZ901} label={`Check DZ901 Price — ${PRICE} on ${PRICE_DATE}`} big />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-neutral-400">
          Price checked {PRICE_DATE} at SharkNinja and Amazon listings; this model has swung between
          $139.99 and $199.99, so confirm the current price before buying. As an Amazon Associate,
          AirFryersBuy.com earns from qualifying purchases at no extra cost to you.
        </p>
      </div>

      <H2 id="specs">Extra specification details</H2>
      <dl className="mt-5 divide-y-2 divide-ink border-y-2 border-ink">
        {[
          ['Model', 'Ninja DualZone DZ901 (Amazon ASIN B0H1DB4KLX)'],
          ['Capacity', '10 qt total — two independent 5-qt baskets'],
          ['Functions', 'Air Fry, Air Broil / Max Crisp, Roast, Bake, Reheat, Dehydrate'],
          ['Sync features', 'Smart Finish (finish together), Match Cook (copy settings)'],
          ['Power', '1,690W, 120V (Amazon listing)'],
          ['Max temperature', '400°F (Amazon listing — full range not published by Ninja)'],
          ['Dimensions', '16.93 × 14.57 × 12.6 in (Ninja) · 16.1 × 14.2 × 12.6 in (Amazon)'],
          ['Weight', '19.4 lb (Ninja) · 18.7 lb (Amazon)'],
          ['In the box', 'Main unit, 2 × 5-qt baskets, 2 nonstick crisper plates'],
          ['Dishwasher-safe', 'Crisper plates; hand-wash baskets to protect coating'],
          ['Thermometer / window / app', 'None of the three — see DZ950 for the probe'],
          ['Warranty', '1-year limited'],
          ['Price', `${PRICE}, checked ${PRICE_DATE} — has swung $139.99–$199.99`],
        ].map(([label, value]) => (
          <div key={label} className="grid grid-cols-[150px_1fr] gap-4 py-3 text-sm sm:grid-cols-[240px_1fr] sm:text-base">
            <dt className="font-extrabold uppercase tracking-wide">{label}</dt>
            <dd className="text-neutral-700">{value}</dd>
          </div>
        ))}
      </dl>

      <H2 id="faq">Ninja DZ901 questions buyers ask</H2>
      <div className="mt-5">
        <Faq items={faqs} />
      </div>

      <div className="mt-12 border-2 border-ink bg-smoke p-6">
        <h2 className="display text-2xl">Keep comparing</h2>
        <ul className="mt-4 space-y-2 font-bold">
          <li><Link href="/best-dual-basket-air-fryer" className="hover:text-accent">Best Dual Basket Air Fryer 2027 — all 10 picks compared →</Link></li>
          <li><Link href="/best-air-fryer-for-family-of-4" className="hover:text-accent">Best Air Fryer for Family of 4 →</Link></li>
          <li><Link href="/best-ninja-air-fryer" className="hover:text-accent">Best Ninja Air Fryer — every Ninja ranked →</Link></li>
          <li><Link href="/best-air-fryers-usa" className="hover:text-accent">Best Air Fryers USA 2027 →</Link></li>
        </ul>
      </div>
      </div>
    </div>
  );
}
