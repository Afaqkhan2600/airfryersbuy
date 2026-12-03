import type { Metadata } from 'next';
import { ukPicks, PRICE_NOTE } from '@/data/airfryers';
import { siteMetadata } from '@/lib/seo';
import { RankedList } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Breadcrumbs, AffiliateNote } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Best Air Fryers UK 2026 — Ranked Top 7',
  description:
    'The best air fryers to buy in the UK in 2026, ranked by score. Ninja, Cosori, Philips and Tower — with prices, specs and Amazon links.',
  path: '/best-air-fryers-uk',
  keywords: ['best air fryer UK', 'Ninja AF400UK', 'Cosori TurboBlaze UK', 'air fryer reviews UK'],
});

export default function BestUkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Best Air Fryers UK' }]} />
      <p className="eyebrow mt-6 text-accent">United Kingdom · Updated Dec 2026</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Best Air Fryers<br />UK 2026</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">
        Seven models, ranked 01–07 by our score out of 10. Our UK #1 is the Ninja Foodi Max Dual
        Zone AF400UK — the best dual-zone air fryer for most families.
      </p>
      <div className="mt-8">
        <RankedList products={ukPicks} region="uk" />
      </div>
      <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>
      <AffiliateNote />
      <h2 className="display mt-14 text-3xl sm:text-4xl">Compare — UK</h2>
      <div className="mt-6">
        <ComparisonTable products={ukPicks} region="uk" />
      </div>
    </div>
  );
}
