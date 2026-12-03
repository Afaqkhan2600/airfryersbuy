'use client';

import { ukPicks, usPicks, PRICE_NOTE } from '@/data/airfryers';
import { useRegion } from '@/lib/region';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Breadcrumbs, AffiliateNote } from '@/components/ui';

export default function ComparePage() {
  const { region } = useRegion();
  const picks = region === 'uk' ? ukPicks : usPicks;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Compare' }]} />
      <p className="eyebrow mt-6 text-accent">Side by side · {region === 'uk' ? 'UK' : 'USA'}</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Compare Air Fryers</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">
        Every ranked model, side by side. Use the UK / USA switcher in the header to change
        region — prices, rankings and Amazon links update throughout the site.
      </p>
      <div className="mt-8">
        <ComparisonTable products={picks} region={region} />
      </div>
      <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>
      <AffiliateNote />
    </div>
  );
}
