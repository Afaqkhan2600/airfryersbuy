'use client';

import Link from 'next/link';
import { ukPicks, usPicks, euPicks, PRICE_NOTE, EU_PRICE_NOTE } from '@/data/airfryers';
import { useRegion } from '@/lib/region';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Breadcrumbs, AffiliateNote } from '@/components/ui';

export default function ComparePage() {
  const { region } = useRegion();
  const picks = region === 'uk' ? ukPicks : region === 'eu' ? euPicks : usPicks;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Compare' }]} />
      <p className="eyebrow mt-6 text-accent">Side by side · {region === 'uk' ? 'UK' : region === 'eu' ? 'EU' : 'USA'}</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Compare Air Fryers</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">
        Every ranked model, side by side. Use the UK / USA / EU switcher in the header to change
        region — prices, rankings and Amazon links update throughout the site.
      </p>
      <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600">
        The UK, USA and EU lists are different models, so do not compare them against each other. EU models are 220–240V with a continental plug and EUR prices.
        A Cosori TurboBlaze in the UK is a 6-litre fryer with a UK plug; the Cosori TurboBlaze
        in the USA is a 6-quart fryer with a US plug and different voltage. The Ninja models
        are different in each country too. Compare within your region, and buy the model sold
        in your country.
      </p>

      <h2 className="display mt-10 text-3xl">How to use this table</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl">1 · Start with size</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">Match the capacity to your household first: 2–4 litres / 2–4 qt for one person, 4–6 litres / 5–6 qt for two people, 6 litres / 6 qt or more single — or 7.6–9.5 litres / 8–10 qt dual — for a family of four. A fryer that is too small cooks in batches every night; a fryer that is too big wastes worktop.</p>
        </section>
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl">2 · Read the score, then the cons</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">The score out of 10 is built the same way for every model — see <Link href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">how we test</Link>. But a 9.4 and a 9.2 are close, and the difference is usually in the cons: no window, no dishwasher-safe parts, too tall for your cupboards. Read the cons before you buy.</p>
        </section>
        <section className="border-2 border-ink p-5">
          <h3 className="display text-xl">3 · Check the price date</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">Prices here are Dec 2026 snapshots, and they move — the Ninja DZ901 moved from $199.99 to $139.99, and the Breville at $299.95 was a Black Friday price only. Use the table to shortlist, then check the current price on Amazon before you buy.</p>
        </section>
      </div>

      <div className="mt-8">
        <ComparisonTable products={picks} region={region} />
      </div>
      <p className="mt-4 text-xs text-neutral-500">{region === 'eu' ? EU_PRICE_NOTE : PRICE_NOTE}</p>

      <h2 className="display mt-12 text-3xl">Our verdict — who should buy what</h2>
      <div className="mt-5 space-y-4">
        <section className="border-2 border-ink bg-smoke p-5 shadow-hard">
          <h3 className="display text-xl">Best for singles and couples</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">A single basket of 5–6 litres / 5–6 qt is the sweet spot. In the USA, the <Link href="/reviews/ninja-air-fryer-pro-af141" className="font-bold underline underline-offset-4 hover:text-accent">Ninja AF141</Link> (5 qt, $78.99, Dec 2026) had the crispiest fries in Wirecutter’s test, and the <Link href="/reviews/cosori-turboblaze-6qt-caf-dc601" className="font-bold underline underline-offset-4 hover:text-accent">Cosori TurboBlaze 6-Qt</Link> ($89.98) is the best all-rounder. In the UK, the <Link href="/reviews/cosori-turboblaze-6l" className="font-bold underline underline-offset-4 hover:text-accent">Cosori TurboBlaze 6L</Link> (£94.98) is the best single drawer. For one person on a budget, the <Link href="/reviews/dash-tasti-crisp-dcaf260" className="font-bold underline underline-offset-4 hover:text-accent">Dash Tasti-Crisp</Link> (2.6 qt, about $60) in the USA or the <Link href="/reviews/ninja-af160uk" className="font-bold underline underline-offset-4 hover:text-accent">Ninja AF160UK</Link> (5.2L, about £99) in the UK are the small picks.</p>
        </section>
        <section className="border-2 border-ink bg-smoke p-5 shadow-hard">
          <h3 className="display text-xl">Best for families of four or more</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">Buy dual-zone. In the UK, the <Link href="/reviews/ninja-foodi-max-dual-af400uk" className="font-bold underline underline-offset-4 hover:text-accent">Ninja AF400UK</Link> (9.5L, £156.79–£159.99, 9.4/10) is our best overall, and the <Link href="/reviews/ninja-double-stack-xl-sl400uk" className="font-bold underline underline-offset-4 hover:text-accent">Ninja SL400UK</Link> (9.5L, £179–£179.99) is the best for narrow kitchens. In the USA, the <Link href="/reviews/ninja-dualzone-dz901" className="font-bold underline underline-offset-4 hover:text-accent">Ninja DualZone DZ901</Link> (10 qt, $139.99) cooks a main and a side together and finishes them at the same time.</p>
        </section>
        <section className="border-2 border-ink bg-smoke p-5 shadow-hard">
          <h3 className="display text-xl">Best on a budget</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">In the UK, the Cosori 5.5L is our budget pick, and the <Link href="/reviews/instant-vortex-plus-dual-7-6l" className="font-bold underline underline-offset-4 hover:text-accent">Instant Vortex Plus Dual 7.6L</Link> (£93–£150) is the best for chips at a low price. In the USA, the <Link href="/reviews/gourmia-gaf486" className="font-bold underline underline-offset-4 hover:text-accent">Gourmia GAF486</Link> (about $45) and the Dash Tasti-Crisp (about $60) are the cheapest fryers we list that still cook well — but check the size first, because both are small.</p>
        </section>
        <section className="border-2 border-ink bg-smoke p-5 shadow-hard">
          <h3 className="display text-xl">Best premium buy</h3>
          <p className="mt-2 leading-relaxed text-neutral-600">The <Link href="/reviews/breville-smart-oven-air-fryer-pro" className="font-bold underline underline-offset-4 hover:text-accent">Breville Smart Oven Air Fryer Pro</Link> ($399.95, Dec 2026) is a full oven replacement — toast, bake, roast and air fry — but its parts are not dishwasher-safe. The <Link href="/reviews/typhur-dome-2" className="font-bold underline underline-offset-4 hover:text-accent">Typhur Dome 2</Link> ($386) is the premium basket pick in the USA, with a wide flat drawer. Buy premium only if you want the extra capacity or functions; above $150 / £150 you are paying for capacity and build, not better crisping.</p>
        </section>
      </div>
      <p className="mt-6 leading-relaxed text-neutral-600">
        Still not sure? Read the full ranked reviews — <Link href="/best-air-fryers-uk" className="font-bold underline underline-offset-4 hover:text-accent">Best Air Fryer UK 2027</Link> and{' '}
        <Link href="/best-air-fryers-usa" className="font-bold underline underline-offset-4 hover:text-accent">Best Air Fryer USA 2027</Link> and{' '}
        <Link href="/best-air-fryers-eu" className="font-bold underline underline-offset-4 hover:text-accent">Best Air Fryer EU 2027</Link> — or our{' '}
        <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">buying guide</Link> for
        size, budget and cleaning in plain English.
      </p>
      <AffiliateNote />
    </div>
  );
}
