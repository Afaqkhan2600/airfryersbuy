import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'How We Test Air Fryers — Our Scoring Method',
  description:
    'How AirFryersBuy.com tests air fryers: chips, chicken, cleaning, noise, capacity and value — scored out of 10, the same way for every model.',
  path: '/how-we-test',
});

const TESTS = [
  { n: '01', title: 'Chips', weight: '25%', body: 'Frozen and fresh-cut chips, cooked to the manufacturer guidance. Scored on even browning, crunch, and interior fluffiness. The ultimate test — it exposes weak airflow fast.' },
  { n: '02', title: 'Chicken & everyday food', weight: '25%', body: 'Chicken thighs, nuggets, vegetables and reheated leftovers. Scored on even cooking, juiciness, and whether the basket size actually fits a family portion.' },
  { n: '03', title: 'Ease of use', weight: '15%', body: 'Controls, display clarity, presets, preheat time and how intuitive the fryer is on day one — no manual required.' },
  { n: '04', title: 'Cleaning', weight: '15%', body: 'How easily the basket, crisper plate and drawer clean by hand and in the dishwasher, and whether non-stick coatings survive repeated use.' },
  { n: '05', title: 'Noise, size & build', weight: '10%', body: 'Measured noise, worktop footprint, weight and build quality. A great fryer that does not fit your kitchen is not a great buy.' },
  { n: '06', title: 'Value', weight: '10%', body: 'Score per pound / dollar. A £70 fryer that cooks almost as well as a £200 one scores highly here — value is part of the ranking, not an afterthought.' },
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
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {TESTS.map((t) => (
          <section key={t.n} className="border-2 border-ink p-6">
            <div className="flex items-baseline justify-between">
              <p className="display text-5xl text-accent">{t.n}</p>
              <span className="font-black">{t.weight}</span>
            </div>
            <h2 className="display mt-3 text-xl">{t.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t.body}</p>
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
    </div>
  );
}
