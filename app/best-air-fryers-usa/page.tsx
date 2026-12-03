import type { Metadata } from 'next';
import { usPicks, PRICE_NOTE } from '@/data/airfryers';
import { siteMetadata } from '@/lib/seo';
import { RankedList } from '@/components/ProductCard';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Breadcrumbs, AffiliateNote } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Best Air Fryers USA 2026 — Ranked Top 6',
  description:
    'The best air fryers to buy in the USA in 2026, ranked by score. Cosori, Ninja, Instant and Breville — with prices, specs and Amazon links.',
  path: '/best-air-fryers-usa',
  keywords: ['best air fryer USA', 'Cosori TurboBlaze', 'Ninja DualZone', 'air fryer reviews USA'],
});

export default function BestUsaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Best Air Fryers USA' }]} />
      <p className="eyebrow mt-6 text-accent">United States · Updated Dec 2026</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Best Air Fryers<br />USA 2026</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">
        Six models, ranked 01–06 by our score out of 10. Our USA #1 is the Cosori TurboBlaze
        6-Qt — the best all-round air fryer for most American households.
      </p>
      <div className="mt-8">
        <RankedList products={usPicks} region="us" />
      </div>
      <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>
      <AffiliateNote />
      <h2 className="display mt-14 text-3xl sm:text-4xl">Compare — USA</h2>
      <div className="mt-6">
        <ComparisonTable products={usPicks} region="us" />
      </div>
    </div>
  );
}
