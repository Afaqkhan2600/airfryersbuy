import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = siteMetadata({
  title: 'How We Test Air Fryers — Our Scoring Method',
  description:
    'How AirFryersBuy.com tests air fryers: chips, chicken, cleaning, noise, capacity and value — scored out of 10, the same way for every model.',
  path: '/how-we-test',
});

const TESTS: { n: string; title: string; weight: string; body: string[] }[] = [
  {
    n: '01',
    title: 'Chips',
    weight: '25%',
    body: [
      'Frozen and fresh-cut chips, cooked to the manufacturer guidance. Scored on even browning, crunch, and interior fluffiness. This is the ultimate test — it exposes weak airflow fast. A fryer that leaves pale chips in the middle and burnt ones at the edges has an airflow problem no preset can fix, and it loses marks here first.',
      'We weigh the expert tests heavily on chips, because they cook the same food in the same way across models. BBC Good Food, Good Housekeeping Institute, Expert Reviews, Trusted Reviews, RTINGS, Serious Eats and TechGearLab all run chip tests, and where they disagree we say so in the review — for example, TechRadar found the Cosori TurboBlaze inconsistent on chips even though BBC Good Food gave it 5 out of 5.',
    ],
  },
  {
    n: '02',
    title: 'Chicken & everyday food',
    weight: '25%',
    body: [
      'Chicken thighs, nuggets, vegetables and reheated leftovers. Scored on even cooking, juiciness, and whether the basket size actually fits a family portion. A fryer that cooks four chicken thighs evenly in one batch scores higher than one that needs two batches, even if both end up crisp — because batches are where air fryers lose to ovens.',
      'We also look at what each fryer is bad at, not just what it is good at. The Instant Vortex Plus, for example, is praised by Serious Eats and Food Network but rated poorly for frying by RTINGS — that disagreement is reported in its review, not smoothed over. The Ninja AF181 runs hot, about 10.3°F above the set temperature in testing, which matters for chicken: it crisps fast, but it can overcook if you do not watch it.',
    ],
  },
  {
    n: '03',
    title: 'Ease of use',
    weight: '15%',
    body: [
      'Controls, display clarity, presets, preheat time and how intuitive the fryer is on day one — no manual required. A clear display and simple buttons score higher than a long preset list, because most owners end up cooking with manual time and temperature.',
      'We mark fryers down for things that annoy owners every day: no window and no shake reminder on the Ninja AF400UK and the Cosori TurboBlaze, fiddly racks on the Ninja SL400UK, a touchscreen that scratches on the Instant Vortex Plus Dual, and no exact temperature dial on the Ninja Crispi FN101. Small things, but you live with them every night.',
    ],
  },
  {
    n: '04',
    title: 'Cleaning',
    weight: '15%',
    body: [
      'How easily the basket, crisper plate and drawer clean by hand and in the dishwasher, and whether non-stick coatings survive repeated use. On most Ninja, Cosori and Instant models the basket and crisper plate are dishwasher-safe. But it is not universal, and that matters: the Tower T17102 has no dishwasher-safe parts at all — owners rate its cleaning 2 out of 5 — and the Breville Smart Oven Air Fryer Pro’s parts are not dishwasher-safe either.',
      'We also track coating problems reported by owners over time, not just on day one. A small number of Ninja AF400UK owners report the crisper-plate coating peeling, and the DZ901’s drawer coating scratches easily. A fryer that is hard to clean is a fryer that ends up in the cupboard, so cleaning is 15% of the score, not an afterthought.',
    ],
  },
  {
    n: '05',
    title: 'Noise, size & build',
    weight: '10%',
    body: [
      'Measured noise where tests publish it, worktop footprint, weight and build quality. A great fryer that does not fit your kitchen is not a great buy. The Ninja AF400UK measured 60.7dB in tests, is 41.5cm wide and weighs 8.8kg. The Cosori TurboBlaze is one of the quieter models at 27–53dB. The Ninja SL400UK is only 28cm wide but 38.5cm tall and 47cm deep, so it may not fit under low cupboards.',
      'Build quality is judged from owner feedback as well as expert tests: silicone feet that snap off on the SL400UK, a window that cracked after a week on the Tower T17102, racks that feel fiddly on the SL400UK. Where we cannot verify a figure — noise for most models, for example — we do not invent one. The review says so.',
    ],
  },
  {
    n: '06',
    title: 'Value',
    weight: '10%',
    body: [
      'Score per pound / dollar. A £70 fryer that cooks almost as well as a £200 one scores highly here — value is part of the ranking, not an afterthought. That is why a budget model can outrank a flagship on value even when the flagship cooks slightly better.',
      'Prices are Dec 2026 snapshots from Amazon listings, labelled with the date they were checked. They change — the Ninja DZ901 moved from $199.99 to $139.99, and the Breville at $299.95 was a Black Friday price only, back to $399.95 in December. Always check the current price on Amazon before you buy, and do not treat a snapshot price as a live price.',
    ],
  },
];

export default function HowWeTestPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'How We Test' }]} />
      <p className="eyebrow mt-6 text-accent">Same tests · Every model</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">How We Test</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        Every air fryer on this site is scored out of 10 using the same six tests. No paid
        placements, no sponsored rankings — the score is the score.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Our scores are editorial, built from three sources: published independent tests from
        labs and expert reviewers, owner feedback from Amazon and owner forums, and
        manufacturer specifications. We do not run a lab of our own, and we do not pretend
        otherwise. Where the experts disagree — and they often do — we report the
        disagreement in the review instead of picking the verdict that suits us. There is no
        single overall winner in 2026: BBC Good Food, Mumsnet, Expert Reviews, Trusted
        Reviews, RTINGS, Wirecutter, Serious Eats and America’s Test Kitchen split between
        Ninja, Cosori, Instant and Philips depending on what they tested.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {TESTS.map((t) => (
          <section key={t.n} className="border-2 border-ink p-6">
            <div className="flex items-baseline justify-between">
              <p className="display text-5xl text-accent">{t.n}</p>
              <span className="font-black">{t.weight}</span>
            </div>
            <h2 className="display mt-3 text-xl">{t.title}</h2>
            {t.body.map((p, i) => (
              <p key={i} className="mt-2 text-sm leading-relaxed text-neutral-600">{p}</p>
            ))}
          </section>
        ))}
      </div>
      <section className="mt-10 border-2 border-ink bg-smoke p-6 shadow-hard">
        <h2 className="display text-2xl">What our scores mean</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed sm:text-base">
          <li><strong>9.0–10</strong> — Outstanding. Buy with confidence.</li>
          <li><strong>8.5–8.9</strong> — Excellent. A great buy, with minor compromises.</li>
          <li><strong>8.0–8.4</strong> — Good. Solid, but beaten by rivals on value or performance.</li>
          <li><strong>Below 8.0</strong> — Not recommended. We do not list models scoring below 8.0.</li>
        </ul>
        <p className="mt-4 text-sm text-neutral-600">
          Scores are editorial, based on our testing criteria above plus published independent
          tests and owner feedback. Prices are checked Dec 2026 and change — always check the
          current price on Amazon.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="display text-3xl">What we do not do</h2>
        <p className="mt-3 leading-relaxed text-neutral-600">
          We do not invent lab tests. If a model has no independent lab test — the Ninja
          DualZone DZ901, for example — the review says so. We do not invent rating counts,
          either: where a rating count could not be verified, we do not quote one. We do not
          accept paid placements, and no manufacturer pays to change a score or a ranking.
          Amazon ratings are sometimes pooled across sizes, colours or even different models,
          so we treat a star average as a starting point, not a verdict — and we say so when a
          rating is pooled, as with the Ninja AF181.
        </p>
        <p className="mt-3 leading-relaxed text-neutral-600">
          We also do not transfer praise from one model to another. The Philips NA555/09 won
          praise from Expert Reviews, but that praise belongs to the NA555/09 — not to the
          Philips HD9280 we review. The Cosori recall in 2023 covered older Cosori models
          only, not the TurboBlaze, and we say that plainly instead of letting a recall
          scare buyers away from a model it never covered.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="display text-3xl">Prices and corrections</h2>
        <p className="mt-3 leading-relaxed text-neutral-600">
          Prices on this site are snapshots, labelled with the month they were checked — Dec
          2026 for the current reviews. They move, sometimes a lot, and sale prices come and
          go. If you spot a wrong price, a wrong model number or a mistake in a review, tell
          us via the <Link href="/contact" className="font-bold underline underline-offset-4 hover:text-accent">contact page</Link> — we
          correct errors quickly. See also our <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">buying guide</Link> for
          how to choose, and the ranked <Link href="/best-air-fryers-uk" className="font-bold underline underline-offset-4 hover:text-accent">UK</Link> and{' '}
          <Link href="/best-air-fryers-usa" className="font-bold underline underline-offset-4 hover:text-accent">USA</Link> lists for the results.
        </p>
      </section>
      <div className="mt-12">
        <Faq
          items={[
            { q: 'Do you test every air fryer yourself?', a: 'No — and we do not claim to. Our scores are built from published independent tests, owner feedback and manufacturer specifications, using the same six tests for every model. Where a model has no independent lab test, the review says so.' },
            { q: 'Why do experts disagree about the best air fryer?', a: 'Because they test different things. One lab weighs chips most heavily, another weighs crispness, another weighs value. RTINGS, Wirecutter, Serious Eats, BBC Good Food and Expert Reviews split between Cosori, Ninja, Instant and Philips in 2026. We report the disagreement instead of hiding it.' },
            { q: 'Do manufacturers pay for rankings?', a: 'No. No manufacturer pays to change a score or a ranking. We are an Amazon affiliate site — Amazon may pay us a small commission if you buy through a link — but that commission never changes a score. See our affiliate disclosure.' },
            { q: 'Why do scores change?', a: 'Because prices, owner feedback and new expert tests change. A price cut can lift a value score; a run of coating complaints can lower a cleaning score. Prices on the site are Dec 2026 snapshots, so check the current price on Amazon before you buy.' },
          ]}
        />
      </div>
    </div>
  );
}
