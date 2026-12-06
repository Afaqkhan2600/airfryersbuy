'use client';

import Link from 'next/link';
import { ukPicks, usPicks, PRICE_NOTE } from '@/data/airfryers';
import { useRegion } from '@/lib/region';
import { RankedList, ProductPhoto } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Faq } from '@/components/Faq';
import { AffiliateNote, BuyButton } from '@/components/ui';
import { getBuyUrl, getPrice } from '@/data/airfryers';

const FAQS = [
  {
    q: 'What is the best air fryer to buy in 2026?',
    a: 'In the UK, our #1 is the Ninja Foodi Max Dual Zone AF400UK (9.4/10) for families. In the USA, it is the Cosori TurboBlaze 6-Qt (9.3/10) for most households. Both score highest for even crisping, capacity and value.',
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

export default function HomePage() {
  const { region } = useRegion();
  const picks = region === 'uk' ? ukPicks : usPicks;
  const top = [...picks].sort((a, b) => b.rating - a.rating);
  const no1 = top[0];
  const top5 = top.slice(0, 5);

  return (
    <div>
      {/* HERO — Monolith Ranked */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="eyebrow text-accent">Ranked · Tested · Honest — Updated Dec 2026</p>
          <h1 className="display mt-4 text-5xl sm:text-7xl lg:text-8xl">
            Best Air<br />Fryers<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
            The best air fryers to buy in the {region === 'uk' ? 'UK' : 'USA'} — ranked by score,
            not by ads. Pick a winner in minutes.
          </p>

          {/* #1 pick */}
          <div className="mt-10 grid min-w-0 gap-6 border-2 border-ink bg-smoke p-6 shadow-hard md:grid-cols-[auto_200px_minmax(0,1fr)_auto] md:items-center">
            <span className="rank-number rank-number--solid shrink-0 text-8xl sm:text-9xl">01</span>
            <div className="min-w-0">
              <ProductPhoto product={no1} size="card" />
            </div>
            <div className="min-w-0">
              <p className="eyebrow text-accent">#1 Pick — {region === 'uk' ? 'UK' : 'USA'}</p>
              <h2 className="display mt-2 text-2xl sm:text-4xl">{no1.name}</h2>
              <p className="mt-2 max-w-xl text-neutral-600">{no1.summary}</p>
              <p className="mt-3 text-sm font-bold">
                Score {no1.rating.toFixed(1)}/10 · {no1.capacity} · {getPrice(no1, region)}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <BuyButton href={getBuyUrl(no1, region)} big />
              <Link href={`/reviews/${no1.slug}`} className="text-center text-sm font-extrabold uppercase tracking-wide underline underline-offset-4 hover:text-accent">
                Read the full review →
              </Link>
            </div>
          </div>
          <AffiliateNote />
        </div>
      </section>

      {/* RANKED TOP 5 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-accent">The Ranking</p>
            <h2 className="display mt-2 text-3xl sm:text-5xl">Top 5 — {region === 'uk' ? 'UK' : 'USA'}</h2>
          </div>
          <Link href={region === 'uk' ? '/best-air-fryers-uk' : '/best-air-fryers-usa'} className="font-extrabold uppercase tracking-wide underline underline-offset-4 hover:text-accent">
            See all {picks.length} →
          </Link>
        </div>
        <div className="mt-8">
          <RankedList products={top5} region={region} />
        </div>
        <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>
      </section>

      {/* COMPARE */}
      <section className="border-y-2 border-ink bg-smoke">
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
