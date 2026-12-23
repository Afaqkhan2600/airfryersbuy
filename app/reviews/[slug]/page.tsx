import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { airfryers, getBuyUrl, getPrice, PRICE_NOTE, type AirFryer } from '@/data/airfryers';
import { productJsonLd, siteMetadata } from '@/lib/seo';
import { ProsCons, VerdictBox } from '@/components/ComparisonTable';
import { ProductPhoto } from '@/components/ProductCard';
import { AffiliateNote, Breadcrumbs, BuyButton, RatingStars, ScoreBar } from '@/components/ui';

export function generateStaticParams() {
  return airfryers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = airfryers.find((p) => p.slug === slug);
  if (!product) return {};
  return siteMetadata({
    title: `${product.name} Review — ${product.rating.toFixed(1)}/10`,
    description: product.summary,
    path: `/reviews/${product.slug}`,
    keywords: [product.name, `${product.brand} air fryer`, 'air fryer review'],
  });
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product: AirFryer | undefined = airfryers.find((p) => p.slug === slug);
  if (!product) notFound();

  const siblings = airfryers
    .filter((p) => p.region === product.region && p.slug !== product.slug)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  const rank = [...airfryers.filter((p) => p.region === product.region)]
    .sort((a, b) => b.rating - a.rating)
    .findIndex((p) => p.slug === product.slug) + 1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <Breadcrumbs
        items={[
          { label: product.region === 'uk' ? 'Best UK' : 'Best USA', href: product.region === 'uk' ? '/best-air-fryers-uk' : '/best-air-fryers-usa' },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr] md:items-start">
        <span className="rank-number rank-number--solid text-8xl sm:text-9xl">{String(rank).padStart(2, '0')}</span>
        <div>
          {product.badge && (
            <p className="inline-block bg-ink px-2 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">{product.badge}</p>
          )}
          <h1 className="display mt-3 text-4xl sm:text-6xl">{product.name}</h1>
          <p className="mt-3 text-xl leading-relaxed text-neutral-600">{product.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <RatingStars stars={product.stars} />
            <span className="text-sm text-neutral-500">{product.reviewCount.toLocaleString()} ratings</span>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center border-2 border-ink bg-white p-6 shadow-hard">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            title={product.name}
            className="h-64 w-auto max-w-full object-contain sm:h-72"
          />
        ) : (
          <div className="flex h-64 w-full max-w-md items-center justify-center border-2 border-dashed border-line bg-smoke text-center font-bold text-neutral-500">
            Photo coming soon — {product.name}
          </div>
        )}
      </div>

      <div className="mt-10 grid min-w-0 gap-8 border-2 border-ink bg-[#17130f] p-6 text-white shadow-[8px_8px_0_0_#c2410c] sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] md:items-center [&_.score-track]:bg-[#3a322b] [&_.eyebrow]:text-[#d8cfc4] [&_p]:text-[#d8cfc4]">
        <div className="min-w-0 max-w-xl">
          <ScoreBar score={product.rating} />
          <p className="mt-4 text-base leading-relaxed text-[#d8cfc4]">{product.summary}</p>
        </div>
        <div className="flex w-full min-w-0 max-w-[420px] flex-col gap-2 md:justify-self-end">
          <span className="eyebrow text-neutral-500">Price · {product.region === 'uk' ? 'UK' : 'USA'}</span>
          <span className="display text-4xl text-white">{getPrice(product, product.region)}</span>
          <BuyButton href={getBuyUrl(product, product.region)} big />
          <AffiliateNote compact />
        </div>
      </div>

      <div className="mt-10">
        <VerdictBox verdict={product.verdict} productName={product.name} />
      </div>

      {product.reviewBody && product.reviewBody.length > 0 && (
        <>
          <h2 className="display mt-12 text-3xl">In-depth review</h2>
          <div className="mt-5 space-y-4">
            {product.reviewBody.map((para, i) => (
              <p key={i} className="leading-relaxed text-neutral-600">{para}</p>
            ))}
          </div>
        </>
      )}

      <h2 className="display mt-12 text-3xl">Pros &amp; Cons</h2>
      <div className="mt-5">
        <ProsCons pros={product.pros} cons={product.cons} />
      </div>

      <h2 className="display mt-12 text-3xl">Key Features</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {product.features.map((f) => (
          <li key={f} className="border-2 border-ink px-4 py-3 font-bold">— {f}</li>
        ))}
      </ul>

      <h2 className="display mt-12 text-3xl">Specifications</h2>
      <dl className="mt-5 divide-y-2 divide-ink border-y-2 border-ink">
        {product.specs.map((s) => (
          <div key={s.label} className="grid grid-cols-[160px_1fr] gap-4 py-3 text-sm sm:grid-cols-[220px_1fr]">
            <dt className="font-extrabold uppercase tracking-wide">{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-neutral-500">{PRICE_NOTE}</p>

      <h2 className="display mt-12 text-3xl">More in {product.region === 'uk' ? 'the UK' : 'the USA'}</h2>
      <ul className="mt-5 space-y-3">
        {siblings.map((s) => (
          <li key={s.slug} className="flex min-w-0 flex-wrap items-center gap-3 border-2 border-ink px-4 py-3">
            <ProductPhoto product={s} size="thumb" />
            <Link href={`/reviews/${s.slug}`} className="min-w-0 flex-1 font-extrabold hover:text-accent">{s.name}</Link>
            <span className="shrink-0 text-sm font-bold">{s.rating.toFixed(1)}/10 · {getPrice(s, s.region)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
