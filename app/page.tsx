'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ukPicks,
  usPicks,
  euPicks,
  PRICE_NOTE,
  EU_PRICE_NOTE,
  getProduct,
  getBuyUrl,
  getPrice,
  type AirFryer,
  type Region,
} from '@/data/airfryers';
import { useRegion } from '@/lib/region';
import { ProductCard } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Faq } from '@/components/Faq';
import { AffiliateNote, BuyButton } from '@/components/ui';

const FAQS = [
  {
    q: 'What is the best air fryer to buy in 2026?',
    a: 'In the UK, our #1 is the Ninja Foodi Max Dual Zone AF400UK (9.4/10) for families. In the USA, it is the Cosori TurboBlaze 6-Qt (9.3/10) for most households. In the EU, it is the Ninja Foodi MAX Dual Zone AF400EU (9.4/10), the 220–240V European model. All three score highest for even crisping, capacity and value.',
  },
  {
    q: 'Is a dual-basket air fryer worth it?',
    a: 'Yes, if you cook for 3+ people or often cook a main and a side together. Dual-zone models like the Ninja AF400UK and Ninja DualZone DZ901 finish both baskets at the same time. For one or two people, a single basket is cheaper and smaller.',
  },
  {
    q: 'How big an air fryer do I need?',
    a: '1–2 people: 3.8–5.5L / 4–5 qt. 3–4 people: 5.5–6.5L / 6 qt. 5+ people: 9.5L+ / 10 qt dual-zone. Always check the usable basket size, not just the headline capacity.',
  },
  {
    q: 'Are the prices on this site live?',
    a: 'No — prices are checked in Dec 2026 and change often, especially on Amazon. Always check the current price on Amazon before buying. We never invent prices.',
  },
  {
    q: 'Do you earn money if I buy through your links?',
    a: 'Yes. As an Amazon Associate we earn from qualifying purchases through links on this site, at no extra cost to you. It does not affect our scores or rankings.',
  },
];

/* ── Finder: which air fryer is right for you ────────────────────────────
   size × budget × region → the one fryer to buy, with the honest reason.
   When a budget cannot feed that household, the match says so and shows
   the cheapest fryer that can. Slugs must exist in data/airfryers.ts. */
type Size = 'single' | 'family' | 'five';
type Budget = 'under50' | 'under100' | 'under200' | 'any';
type Match = { slug: string; why: string; note?: string };

const MATCH: Record<Region, Record<Size, Record<Budget, Match>>> = {
  uk: {
    single: {
      under50: {
        slug: 'cosori-5-5l-cp158-af',
        why: 'Nothing good costs under £50 — this is the cheapest fryer we would actually buy. Simple 5.5L single drawer, great for one or two people.',
        note: '£30 over your budget — but the cheapest fryer we recommend.',
      },
      under100: {
        slug: 'cosori-turboblaze-6l',
        why: 'Best single drawer under £100. Quiet, even cooking, and the crispiest results in its price range.',
      },
      under200: {
        slug: 'cosori-turboblaze-6l',
        why: 'Best single drawer under £100. Quiet, even cooking, and the crispiest results in its price range.',
      },
      any: {
        slug: 'cosori-turboblaze-6l',
        why: 'Best single drawer full stop. For one or two people, nothing beats it — and it costs under £100.',
      },
    },
    family: {
      under50: {
        slug: 'instant-vortex-plus-dual-7-6l',
        why: 'Under £50 will not feed a family of 4 — the cheapest dual-zone that will is this one. Two drawers, windows and lights, best chips we scored.',
        note: '£43 over your budget — but the cheapest dual that feeds 4.',
      },
      under100: {
        slug: 'instant-vortex-plus-dual-7-6l',
        why: 'Best dual-zone under £100. Two drawers, SyncCook, and the best chips we scored.',
      },
      under200: {
        slug: 'ninja-foodi-max-dual-af400uk',
        why: 'Best overall. Two 4.75L drawers, cook two foods at once and finish together — a whole family meal in one go.',
      },
      any: {
        slug: 'ninja-foodi-max-dual-af400uk',
        why: 'Best overall. Two 4.75L drawers, cook two foods at once and finish together — a whole family meal in one go.',
      },
    },
    five: {
      under50: {
        slug: 'instant-vortex-plus-dual-7-6l',
        why: 'Under £50 will not feed 5 or more — the cheapest dual-zone that will is this one. Two drawers, best chips we scored.',
        note: '£43 over your budget — but the cheapest dual that feeds 5+.',
      },
      under100: {
        slug: 'instant-vortex-plus-dual-7-6l',
        why: 'Best dual-zone under £100. Two drawers, SyncCook, and the best chips we scored.',
      },
      under200: {
        slug: 'ninja-foodi-max-dual-af400uk',
        why: 'Best overall. 9.5L across two drawers — the only fryer here that comfortably feeds 5 or more.',
      },
      any: {
        slug: 'ninja-foodi-max-dual-af400uk',
        why: 'Best overall. 9.5L across two drawers — the only fryer here that comfortably feeds 5 or more.',
      },
    },
  },
  us: {
    single: {
      under50: {
        slug: 'gourmia-gaf486',
        why: 'Best under $50. Small, simple and cheap — the right first fryer for one or two people.',
      },
      under100: {
        slug: 'ninja-air-fryer-pro-af141',
        why: 'Wirecutter top pick. The crispiest fries and wings we scored, made for 1–3 people and small kitchens.',
      },
      under200: {
        slug: 'ninja-air-fryer-pro-af141',
        why: 'Wirecutter top pick. The crispiest fries and wings we scored, made for 1–3 people and small kitchens.',
      },
      any: {
        slug: 'ninja-air-fryer-pro-af141',
        why: 'Wirecutter top pick. The crispiest fries and wings we scored, made for 1–3 people and small kitchens.',
      },
    },
    family: {
      under50: {
        slug: 'instant-vortex-plus-6qt-clearcook',
        why: 'Under $50 will not feed a family of 4 — the cheapest that will is this one. Clear window, big 6-Qt drawer, best budget family pick.',
        note: '$30 over your budget — but the cheapest that feeds 4.',
      },
      under100: {
        slug: 'cosori-turboblaze-6qt-caf-dc601',
        why: 'Best overall in the USA. Quiet, even, and the best everyday fryer for most households.',
      },
      under200: {
        slug: 'ninja-dualzone-dz901',
        why: 'Best dual-zone in the USA. Two independent zones — mains and sides finish together for the whole family.',
      },
      any: {
        slug: 'ninja-dualzone-dz901',
        why: 'Best dual-zone in the USA. Two independent zones — mains and sides finish together for the whole family.',
      },
    },
    five: {
      under50: {
        slug: 'instant-vortex-plus-6qt-clearcook',
        why: 'Under $50 will not feed 5 or more — the cheapest that will is this one. Big 6-Qt drawer, best budget family pick.',
        note: '$30 over your budget — but the cheapest that feeds 5+.',
      },
      under100: {
        slug: 'cosori-turboblaze-6qt-caf-dc601',
        why: 'Best overall in the USA. Quiet, even, and the best everyday fryer for most households.',
      },
      under200: {
        slug: 'ninja-dualzone-dz901',
        why: 'Best dual-zone in the USA. Two independent zones — mains and sides finish together for the whole family.',
      },
      any: {
        slug: 'ninja-dualzone-dz901',
        why: 'Best dual-zone in the USA. Two independent zones — mains and sides finish together for the whole family.',
      },
    },
  },
  eu: {
    single: {
      under50: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Nothing good costs under €50 — this is the cheapest fryer we would actually buy in the EU. Two windowed baskets and SYNC cooking for about €100.',
        note: 'About €50 over your budget — but the cheapest EU fryer we recommend.',
      },
      under100: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Best EU value at €99.98 (Dec 2026). Two 4.25L baskets with windows and lights, SYNC finish, and a lower 1,750W draw for older wiring.',
      },
      under200: {
        slug: 'cosori-turboblaze-6l-eu',
        why: 'Best single drawer in the EU. Quiet DC motor, even browning, and a wide square 6L basket for one dish at a time.',
      },
      any: {
        slug: 'cosori-turboblaze-6l-eu',
        why: 'Best single drawer full stop in the EU. Quiet, fast and even — and around €108, not premium money.',
      },
    },
    family: {
      under50: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Under €50 will not feed a family of 4 — the cheapest EU dual that will is this one. Two baskets, windows, SYNC cooking.',
        note: 'About €50 over your budget — but the cheapest EU dual that feeds 4.',
      },
      under100: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Best EU dual under €100. Two baskets with windows and lights, SYNC finish, €99.98 in Dec 2026.',
      },
      under200: {
        slug: 'ninja-foodi-max-dual-af400eu',
        why: 'Best overall in the EU. Two 4.75L drawers, 2,470W, cook a main and a side together and finish at the same time.',
      },
      any: {
        slug: 'ninja-foodi-flexdrawer-af500eu',
        why: 'Biggest EU drawer: one 10.4L MegaZone for a whole chicken, or split it into two zones for a main and a side.',
      },
    },
    five: {
      under50: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Under €50 will not feed 5 or more — the cheapest EU dual that comes close is this one. Two baskets, windows, SYNC cooking.',
        note: 'About €50 over your budget — but the cheapest EU dual for a big household.',
      },
      under100: {
        slug: 'cosori-dual-basket-8-5l-caf-r903',
        why: 'Best EU dual under €100. 8.5L across two windowed baskets with SYNC finish.',
      },
      under200: {
        slug: 'ninja-foodi-max-dual-af400eu',
        why: 'Best overall in the EU. 9.5L across two drawers — comfortably feeds 5 or more.',
      },
      any: {
        slug: 'ninja-foodi-flexdrawer-af500eu',
        why: 'The 10.4L MegaZone is the biggest EU drawer here — whole chicken, big joints, or two zones when you split it.',
      },
    },
  },
};

/* Ranked order for "All the air fryers" — matches the UK/USA articles
   (rating order alone would put DZ901 ahead of AF141 in the USA). */
const UK_ORDER = [
  'ninja-foodi-max-dual-af400uk',
  'ninja-double-stack-xl-sl400uk',
  'cosori-turboblaze-6l',
  'philips-5000-series-hd9280',
  'instant-vortex-plus-dual-7-6l',
  'ninja-af160uk',
  'cosori-5-5l-cp158-af',
  'tower-t17102-vortex-11l',
];
const EU_ORDER = [
  'ninja-foodi-max-dual-af400eu',
  'ninja-foodi-flexdrawer-af500eu',
  'ninja-double-stack-xl-sl400eu',
  'cosori-dual-basket-8-5l-caf-r903',
  'cosori-turboblaze-6l-eu',
  'ninja-air-fryer-max-pro-af180eu',
  'philips-5000-series-hd9280-70-eu',
  'instant-vortex-plus-dual-7-6l-eu',
];
const US_ORDER = [
  'cosori-turboblaze-6qt-caf-dc601',
  'ninja-air-fryer-pro-af141',
  'instant-vortex-plus-6qt-clearcook',
  'ninja-air-fryer-pro-xl-af181',
  'ninja-dualzone-dz901',
  'ninja-crispi-fn101',
  'typhur-dome-2',
  'breville-smart-oven-air-fryer-pro',
  'ninja-crispi-pro-as101',
  'gourmia-gaf486',
  'dash-tasti-crisp-dcaf260',
];

const BRANDS = [
  {
    name: 'Ninja',
    count: '8 models reviewed',
    why: 'The dual-zone kings. Best if you cook two things at once or feed a family.',
    href: '/reviews/ninja-foodi-max-dual-af400uk',
    linkLabel: 'See the best Ninja →',
  },
  {
    name: 'Cosori',
    count: '3 models reviewed',
    why: 'The value pick. Quiet, even cooking, and the best single drawer under £100 / $100.',
    href: '/reviews/cosori-turboblaze-6qt-caf-dc601',
    linkLabel: 'See the best Cosori →',
  },
  {
    name: 'Instant',
    count: '2 models reviewed',
    why: 'Best for chips and frozen food, with windows and lights so you can watch it cook.',
    href: '/reviews/instant-vortex-plus-dual-7-6l',
    linkLabel: 'See the best Instant →',
  },
  {
    name: 'Philips',
    count: '1 model reviewed',
    why: 'The simple, even, set-and-forget drawer — plus app recipes if you want them.',
    href: '/reviews/philips-5000-series-hd9280',
    linkLabel: 'See the Philips pick →',
  },
  {
    name: 'Breville',
    count: '1 model reviewed',
    why: 'The premium one. An oven that air fries — for serious cooks, not first-timers.',
    href: '/reviews/breville-smart-oven-air-fryer-pro',
    linkLabel: 'See the Breville pick →',
  },
  {
    name: 'Tower',
    count: '1 model reviewed',
    why: 'Big capacity for small money — 11 litres for under £90, if you will hand-wash.',
    href: '/reviews/tower-t17102-vortex-11l',
    linkLabel: 'See the Tower pick →',
  },
];

const SIZE_OPTIONS: { value: Size; label: string }[] = [
  { value: 'single', label: 'Just me / two of us' },
  { value: 'family', label: 'Family of 4' },
  { value: 'five', label: 'Feeding 5 or more' },
];
const BUDGET_OPTIONS: Record<Region, { value: Budget; label: string }[]> = {
  uk: [
    { value: 'under50', label: 'Under £50' },
    { value: 'under100', label: 'Under £100' },
    { value: 'under200', label: 'Under £200' },
    { value: 'any', label: 'Best, any price' },
  ],
  us: [
    { value: 'under50', label: 'Under $50' },
    { value: 'under100', label: 'Under $100' },
    { value: 'under200', label: 'Under $200' },
    { value: 'any', label: 'Best, any price' },
  ],
  eu: [
    { value: 'under50', label: 'Under €50' },
    { value: 'under100', label: 'Under €100' },
    { value: 'under200', label: 'Under €200' },
    { value: 'any', label: 'Best, any price' },
  ],
};

export default function HomePage() {
  const { region, setRegion } = useRegion();
  const [size, setSize] = useState<Size>('family');
  const [budget, setBudget] = useState<Budget>('under200');

  const picks = region === 'uk' ? ukPicks : region === 'eu' ? euPicks : usPicks;
  const top = [...picks].sort((a, b) => b.rating - a.rating);
  const top5 = top.slice(0, 5);

  const matchEntry = MATCH[region][size][budget];
  const match: AirFryer | undefined = getProduct(matchEntry.slug);
  const orderedSlugs = region === 'uk' ? UK_ORDER : region === 'eu' ? EU_ORDER : US_ORDER;
  const ranked: AirFryer[] = orderedSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is AirFryer => Boolean(p));

  return (
    <div>
      {/* HERO + FINDER — Which air fryer is right for you? */}
      <section className="border-b-2 border-ink bg-[#fff7f0]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="eyebrow text-accent">Best Air Fryer 2027 — Tested &amp; Ranked</p>
          <h1 className="display mt-4 text-5xl leading-[0.98] sm:text-7xl">
            Which air fryer is <span className="text-accent">right for you?</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
            No endless scrolling, no guessing. Answer two questions and we show you the one
            fryer to buy — with its photo, its score, its price, and the button to buy it.
          </p>

          <div className="mt-10 flex flex-wrap border-2 border-ink bg-white shadow-hard">
            {/* Steps */}
            <div className="min-w-0 flex-1 basis-[520px] p-6 sm:p-8">
              <p className="eyebrow text-accent">Step 1 — Who are you cooking for?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setSize(o.value)}
                    aria-pressed={size === o.value}
                    className={`border-2 border-ink px-4 py-3 text-sm font-extrabold ${
                      size === o.value ? 'bg-accent text-white shadow-[3px_3px_0_0_#0a0a0a]' : 'bg-white hover:border-accent'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <p className="eyebrow mt-6 text-accent">Step 2 — What is your budget?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BUDGET_OPTIONS[region].map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setBudget(o.value)}
                    aria-pressed={budget === o.value}
                    className={`border-2 border-ink px-4 py-3 text-sm font-extrabold ${
                      budget === o.value ? 'bg-accent text-white shadow-[3px_3px_0_0_#0a0a0a]' : 'bg-white hover:border-accent'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-neutral-600">
                Every match is a fryer we scored out of 10 from published expert tests and
                thousands of owner reviews.{' '}
                <Link href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">
                  See how we test →
                </Link>
              </p>
            </div>

            {/* Your match — with the recommended fryer's photo */}
            <div className="min-w-0 flex-1 basis-[340px] bg-ink p-6 text-white sm:p-8">
              {match ? (
                <>
                  <p className="eyebrow text-[#ff8a4d]">Your match</p>
                  {/* Photo on top, full width of the match card — change h-56 / sm:h-64
                      to make it taller or shorter (e.g. h-72 for a bigger photo). */}
                  {match.image ? (
                    <Link href={`/reviews/${match.slug}`} aria-label={`${match.name} — read the full review`} className="mt-4 block">
                      <img
                        src={match.image}
                        alt={match.name}
                        title={match.name}
                        loading="eager"
                        fetchPriority="high"
                        className="h-56 w-full border-2 border-white/30 bg-white object-contain p-2 sm:h-64"
                      />
                    </Link>
                  ) : (
                    <div className="mt-4 flex h-56 w-full items-center justify-center border-2 border-dashed border-white/40 bg-ink px-2 text-center text-xs font-bold text-neutral-400 sm:h-64">
                      Photo coming soon
                    </div>
                  )}
                  <h2 className="display mt-4 text-2xl leading-tight sm:text-3xl">
                    <Link href={`/reviews/${match.slug}`} className="hover:text-accent">
                      {match.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">{matchEntry.why}</p>
                  <p className="mt-5 text-sm font-bold">
                    <span className="text-accent">★★★★★</span> {match.rating.toFixed(1)}/10
                    {match.reviewCount > 0 && <> · {match.reviewCount.toLocaleString()} owner ratings</>}
                  </p>
                  <div className="mt-2 h-2.5 w-full border border-neutral-600 bg-neutral-800">
                    <div className="h-full bg-accent" style={{ width: `${match.rating * 10}%` }} />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <span className="display text-3xl">{getPrice(match, region)}</span>
                    <BuyButton href={getBuyUrl(match, region)} big />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-neutral-400">
                    {matchEntry.note ?? 'Prices checked Dec 2026 — check current price on Amazon.'}
                  </p>
                  <p className="mt-3 text-sm">
                    <Link href={`/reviews/${match.slug}`} className="font-bold text-[#ff8a4d] underline underline-offset-4 hover:text-white">
                      Read the full {match.name} review →
                    </Link>
                  </p>
                </>
              ) : (
                <p className="text-sm text-neutral-300">No match found — try a different combination.</p>
              )}
            </div>
          </div>
          <AffiliateNote />
        </div>
      </section>

      {/* ALL THE AIR FRYERS — ranked, UK / USA tabs */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="eyebrow text-accent">Every fryer we recommend</p>
        <h2 className="display mt-2 text-3xl sm:text-5xl">All the air fryers, ranked</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
          Every model below is scored out of 10 from published expert tests and thousands of
          owner reviews. Pick your region, find your score, tap the orange button to buy.
        </p>
        <div className="mt-6 inline-flex border-2 border-ink" role="tablist" aria-label="Region">
          <button
            type="button"
            role="tab"
            aria-selected={region === 'uk'}
            onClick={() => setRegion('uk')}
            className={`px-5 py-3 text-sm font-extrabold uppercase tracking-wide ${region === 'uk' ? 'bg-ink text-white' : 'bg-white hover:text-accent'}`}
          >
            UK — 8 fryers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === 'us'}
            onClick={() => setRegion('us')}
            className={`px-5 py-3 text-sm font-extrabold uppercase tracking-wide ${region === 'us' ? 'bg-ink text-white' : 'bg-white hover:text-accent'}`}
          >
            USA — 11 fryers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === 'eu'}
            onClick={() => setRegion('eu')}
            className={`px-5 py-3 text-sm font-extrabold uppercase tracking-wide ${region === 'eu' ? 'bg-ink text-white' : 'bg-white hover:text-accent'}`}
          >
            EU — 8 fryers
          </button>
        </div>
        {region === 'eu' && (
          <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600">
            EU picks are the 220–240V European models with EUR prices.{' '}
            <Link href="/eu" className="font-bold underline underline-offset-4 hover:text-accent">
              Open the EU homepage →
            </Link>{' '}
            or read the full{' '}
            <Link href="/best-air-fryers-eu" className="font-bold underline underline-offset-4 hover:text-accent">
              Best Air Fryers EU guide →
            </Link>
          </p>
        )}
        <ol className="mt-8 space-y-6">
          {ranked.map((p, i) => (
            <li key={p.slug} className="min-w-0">
              <ProductCard product={p} rank={i + 1} region={region} />
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-neutral-500">{region === 'eu' ? EU_PRICE_NOTE : PRICE_NOTE}</p>
      </section>

      {/* BEST BRANDS TO CONSIDER */}
      <section className="border-y-2 border-ink bg-[#fff7f0]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="eyebrow text-accent">Best Brands to Consider</p>
          <h2 className="display mt-2 text-3xl sm:text-5xl">The brands worth your money</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-neutral-600">
            Not every brand is worth considering. These six earned their place here — every one
            has a fryer we scored 8.5 or higher.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((b) => (
              <Link key={b.name} href={b.href} className="group border-2 border-ink bg-white p-6 shadow-hard hover:-translate-x-0.5 hover:-translate-y-0.5">
                <p className="display text-2xl">{b.name}</p>
                <p className="eyebrow mt-1 text-accent">{b.count}</p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{b.why}</p>
                <span className="mt-4 inline-block text-sm font-extrabold uppercase tracking-wide underline underline-offset-4 group-hover:text-accent">
                  {b.linkLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="border-b-2 border-ink bg-smoke">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="eyebrow text-accent">Side by side</p>
          <h2 className="display mt-2 text-3xl sm:text-5xl">Compare at a glance</h2>
          <div className="mt-8">
            <ComparisonTable products={top5} region={region} />
          </div>
          <div className="mt-6">
            <Link href="/compare" className="inline-block border-2 border-ink bg-white px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">
              Compare all models →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE TEST + BUYING GUIDE + HOW TO USE */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/how-we-test" className="group border-2 border-ink p-8 hover:bg-smoke">
          <p className="display text-5xl text-accent">01</p>
          <h3 className="display mt-4 text-2xl">How we test</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">
            Chips, chicken, cleaning, noise and capacity — the same tests, every model, scored out of 10.
          </p>
          <span className="mt-4 inline-block font-extrabold uppercase tracking-wide underline underline-offset-4 group-hover:text-accent">Read how we test →</span>
        </Link>
        <Link href="/buying-guide" className="group border-2 border-ink p-8 hover:bg-smoke">
          <p className="display text-5xl text-accent">02</p>
          <h3 className="display mt-4 text-2xl">Buying guide</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">
            What size do you need? Dual or single? How much should you spend? Answered in plain English.
          </p>
          <span className="mt-4 inline-block font-extrabold uppercase tracking-wide underline underline-offset-4 group-hover:text-accent">Read the guide →</span>
        </Link>
        <Link href="/how-to-use-an-air-fryer" className="group border-2 border-ink p-8 hover:bg-smoke md:col-span-2 lg:col-span-1">
          <p className="display text-5xl text-accent">03</p>
          <h3 className="display mt-4 text-2xl">How to use an air fryer</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">
            Setup, first cook, temperatures, cleaning and safety — every type of air fryer, step by step.
          </p>
          <span className="mt-4 inline-block font-extrabold uppercase tracking-wide underline underline-offset-4 group-hover:text-accent">Read the guide →</span>
        </Link>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <p className="eyebrow text-accent">Questions</p>
        <h2 className="display mt-2 text-3xl sm:text-5xl">FAQ</h2>
        <div className="mt-8">
          <Faq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
