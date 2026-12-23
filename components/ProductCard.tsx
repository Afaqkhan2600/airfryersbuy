import Link from 'next/link';
import type { AirFryer, Region } from '@/data/airfryers';
import { getBuyUrl, getPrice } from '@/data/airfryers';
import { AffiliateNote, AwardScoreRing, BuyButton, RatingStars } from './ui';

export function ProductPhoto({ product, size }: { product: AirFryer; size: 'card' | 'thumb' }) {
  const cls =
    size === 'card'
      ? 'h-44 w-full object-contain sm:h-48 md:h-40 md:w-[180px]'
      : 'h-14 w-14 shrink-0 object-contain';
  if (!product.image) {
    return (
      <div
        className={
          size === 'card'
            ? 'flex h-44 w-full items-center justify-center border-2 border-dashed border-line bg-smoke px-3 text-center text-xs font-bold text-neutral-500 sm:h-48 md:h-40 md:w-[180px]'
            : 'flex h-14 w-14 shrink-0 items-center justify-center border-2 border-dashed border-line bg-smoke text-center text-[10px] font-bold leading-tight text-neutral-500'
        }
      >
        Photo coming soon
      </div>
    );
  }
  return (
    <Link href={`/reviews/${product.slug}`} title={`Read our full ${product.name} review — score, pros, cons and price`} aria-label={`${product.name} — read the full review`}>
      {/* Plain <img> (not next/image): local files, no optimiser config needed, works offline */}
      <img src={product.image} alt={`${product.name} air fryer`} title={`${product.name} air fryer`} loading="lazy" className={cls} />
    </Link>
  );
}

export function ProductCard({
  product,
  rank,
  region,
}: {
  product: AirFryer;
  rank: number;
  region: Region;
}) {
  const rankLabel = String(rank).padStart(2, '0');
  return (
    <article className="grid min-w-0 gap-5 border-2 border-ink bg-white p-5 shadow-hard sm:p-6 md:grid-cols-[auto_180px_minmax(0,1fr)_auto] md:items-start">
      <div className="flex min-w-0 items-start gap-4 md:block">
        <span className="rank-number shrink-0 text-7xl md:text-8xl" aria-label={`Rank ${rank}`}>
          {rankLabel}
        </span>
        {product.badge && (
          <p className="mt-0 inline-block bg-ink px-2 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white md:mt-3">
            {product.badge}
          </p>
        )}
      </div>

      <div className="min-w-0">
        <ProductPhoto product={product} size="card" />
      </div>

      <div className="min-w-0">
        <h3 className="display text-xl leading-tight sm:text-2xl">
          <Link href={`/reviews/${product.slug}`} title={`Read our full ${product.name} review — score, pros, cons and price`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{product.tagline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <RatingStars stars={product.stars} />
          <span className="text-neutral-500">{product.reviewCount.toLocaleString()} ratings</span>
          <span className="font-bold">{product.capacity}</span>
          <span className="text-neutral-500">{product.power}</span>
        </div>
        <div className="mt-4">
          <AwardScoreRing score={product.rating} dark={false} />
        </div>
        <p className="mt-3 text-sm">
          <span className="font-extrabold uppercase tracking-wide">Best for: </span>
          {product.bestFor}
        </p>
      </div>

      <div className="flex min-w-0 flex-col items-start gap-2 border-t-2 border-ink pt-4 md:w-56 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
        <span className="eyebrow text-neutral-500">Price · {region === 'uk' ? 'UK' : 'USA'}</span>
        <span className="display text-3xl">{getPrice(product, region)}</span>
        <BuyButton href={getBuyUrl(product, region)} title={`Check the current Amazon price for ${product.name} — opens Amazon in a new tab (affiliate link)`} />
        <Link href={`/reviews/${product.slug}`} title={`Read our full ${product.name} review — score, pros, cons and price`} className="text-sm font-extrabold uppercase tracking-wide underline underline-offset-4 hover:text-accent">
          Read full review →
        </Link>
        <AffiliateNote compact />
      </div>
    </article>
  );
}

export function RankedList({ products, region }: { products: AirFryer[]; region: Region }) {
  const sorted = [...products].sort((a, b) => b.rating - a.rating);
  return (
    <ol className="space-y-6">
      {sorted.map((p, i) => (
        <li key={p.slug} className="min-w-0">
          <ProductCard product={p} rank={i + 1} region={region} />
        </li>
      ))}
    </ol>
  );
}
