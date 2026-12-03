import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = siteMetadata({
  title: 'Air Fryer Buying Guide — Size, Dual vs Single, How Much to Spend',
  description:
    'How to choose an air fryer: what size you need, dual vs single basket, what to spend, and the mistakes to avoid. Plain English, no jargon.',
  path: '/buying-guide',
});

const SECTIONS = [
  {
    n: '01',
    title: 'What size do you need?',
    body: '1–2 people: 3.8–5.5L (4–5 qt) is plenty — try the Ninja AF160UK in the UK or the Cosori TurboBlaze 6-Qt in the USA. 3–4 people: 5.5–6.5L (6 qt). 5+ people or batch cooking: go dual-zone, 9.5L+ (10 qt), like the Ninja AF400UK or Ninja DualZone DZ901. Always check usable basket space, not just the headline number.',
  },
  {
    n: '02',
    title: 'Dual basket or single?',
    body: 'Dual baskets cook two foods at different temperatures and finish together — a genuine time-saver for families. They cost more and take more worktop. If you mostly cook one dish at a time, a single basket is cheaper, smaller and just as good at crisping.',
  },
  {
    n: '03',
    title: 'How much should you spend?',
    body: 'Under £80 / $80: excellent budget picks exist (Ninja AF160UK, Instant Vortex Plus 6-Qt). £80–£150 / $80–$150: the sweet spot — Cosori TurboBlaze, Philips 5000 Series. £150+ / $150+: dual-zone flagships and premium ovens like the Breville Smart Oven Air Fryer Pro. Above that, you are paying for capacity and build, not better crisping.',
  },
  {
    n: '04',
    title: 'What actually matters',
    body: 'Even browning, a basket that fits your food, easy cleaning, and a size that fits your worktop. Ignore gimmicks: app control is nice, but you will use the manual buttons 95% of the time. Check the max temperature (240°C / 450°F crisps best) and whether parts are dishwasher-safe.',
  },
  {
    n: '05',
    title: 'Mistakes to avoid',
    body: 'Buying too small is the #1 regret — a basket that is overcrowded steams instead of crisps. Buying too big wastes worktop and electricity. And do not trust a single star rating: read our ranked scores and the pros and cons on each review.',
  },
];

export default function BuyingGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Buying Guide' }]} />
      <p className="eyebrow mt-6 text-accent">Plain English · No jargon</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Air Fryer<br />Buying Guide</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        Five questions, answered honestly — so you buy the right air fryer the first time.
      </p>
      <div className="mt-10 space-y-10">
        {SECTIONS.map((s) => (
          <section key={s.n} className="border-t-2 border-ink pt-6">
            <p className="display text-5xl text-accent">{s.n}</p>
            <h2 className="display mt-3 text-2xl sm:text-3xl">{s.title}</h2>
            <p className="mt-3 leading-relaxed text-neutral-600">{s.body}</p>
          </section>
        ))}
      </div>
      <div className="mt-12 border-2 border-ink bg-smoke p-6 shadow-hard">
        <h2 className="display text-2xl">Ready to pick one?</h2>
        <p className="mt-2 text-neutral-600">Start with the ranked lists — UK or USA, whichever is yours.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/best-air-fryers-uk" className="bg-ink px-6 py-3 font-extrabold uppercase tracking-wide text-white hover:bg-accent">Best UK →</Link>
          <Link href="/best-air-fryers-usa" className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">Best USA →</Link>
        </div>
      </div>
      <div className="mt-12">
        <Faq
          items={[
            { q: 'Do air fryers use a lot of electricity?', a: 'No — a typical air fryer uses 1,500–2,400W but cooks much faster than an oven, so it usually costs less per meal. A 10-minute cook at full power costs roughly 5–8p in the UK.' },
            { q: 'Can you put foil or parchment in an air fryer?', a: 'Yes, if it does not block airflow and is weighed down by food. Never use loose foil in a preheating empty basket, and never block the fan.' },
            { q: 'Are air fryers healthier than deep frying?', a: 'Yes — air frying uses up to 70–80% less oil than deep frying for similar crispness, according to manufacturers and independent tests. The food is still fried food, just with far less oil.' },
          ]}
        />
      </div>
    </div>
  );
}
