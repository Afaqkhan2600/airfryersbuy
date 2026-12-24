import Link from 'next/link';
import { useRegion } from '@/lib/region';

export function RatingStars({ stars, size = 'text-base' }: { stars: number; size?: string }) {
  const full = Math.round(stars);
  return (
    <span className={`inline-flex items-center gap-0.5 ${size}`} aria-label={`${stars} out of 5 stars`} title={`Rated ${stars} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? 'text-accent' : 'text-neutral-300'}>
          ★
        </span>
      ))}
      <span className="ml-1 text-sm font-bold text-ink">{stars.toFixed(1)}</span>
    </span>
  );
}

export function ScoreBar({ score, label }: { score: number; label?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="eyebrow text-neutral-500">{label ?? 'Our score'}</span>
        <span className="display text-2xl">{score.toFixed(1)}<span className="text-sm text-neutral-400">/10</span></span>
      </div>
      <div className="score-track w-full" role="img" aria-label={`Score ${score} out of 10`} title={`Our score: ${score} out of 10`}>
        <div className="score-fill" style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

export function BuyButton({
  href,
  label = 'Check Price on Amazon',
  big = false,
  title,
}: {
  href: string;
  label?: string;
  big?: boolean;
  title?: string;
}) {
  return (
    <a
      href={href}
      title={title ?? `${label} — opens Amazon in a new tab (affiliate link)`}
      target="_blank"
      rel="sponsored nofollow noopener"
      style={{ backgroundColor: '#c2410c', color: '#ffffff', textDecoration: 'none', boxSizing: 'border-box', maxWidth: '100%' }}
      className={`buy-btn inline-flex items-center justify-center gap-2 bg-accent font-extrabold uppercase tracking-wide text-white transition hover:bg-accent-dark ${
        big ? 'px-8 py-4 text-base' : 'px-5 py-3 text-sm'
      }`}
    >
      {label} <span aria-hidden>→</span>
    </a>
  );
}

export function AffiliateNote({ compact = false }: { compact?: boolean }) {
  return (
    <p className={`text-neutral-500 ${compact ? 'text-[11px] leading-snug' : 'text-xs leading-relaxed'}`}>
      As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases made through links on
      this page — at no extra cost to you. Prices checked Dec 2026 — check current price on Amazon.
    </p>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="eyebrow text-neutral-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-ink">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">{item.label}</Link>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function RegionToggle() {
  const { region, setRegion } = useRegion();
  return (
    <div className="inline-flex border-2 border-ink" role="group" aria-label="Choose region">
      {(['uk', 'us', 'eu'] as const).map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => setRegion(r)}
          aria-pressed={region === r}
          className={`px-2 py-1.5 text-[11px] font-extrabold uppercase tracking-widest transition sm:px-3 sm:text-xs ${
            region === r ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-smoke'
          }`}
        >
          {r === 'uk' ? '🇬🇧 UK' : r === 'eu' ? '🇪🇺 EU' : '🇺🇸 USA'}
        </button>
      ))}
    </div>
  );
}

/** Round score ring (Design 1) + stars under "Our Score".
 *  Stars are our editorial score shown out of 5 (score / 2) — labelled
 *  "Our score", never presented as an Amazon average. */
export function AwardScoreRing({ score, dark = true }: { score: number; dark?: boolean }) {
  const pct = Math.round(score * 10);
  const stars = score / 2;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
      <div
        role="img"
        aria-label={`Our score ${score.toFixed(1)} out of 10`}
        title={`Our score: ${score.toFixed(1)} out of 10`}
        style={{
          width: '118px', height: '118px', borderRadius: '50%', flexShrink: 0,
          background: `conic-gradient(#c2410c ${pct}%, ${dark ? '#3a322b' : '#e7ded0'} 0)`,
          display: 'grid', placeItems: 'center',
        }}
      >
        <div style={{
          width: '88px', height: '88px', borderRadius: '50%',
          background: dark ? '#17130f' : '#ffffff',
          display: 'grid', placeItems: 'center', textAlign: 'center',
        }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1, color: dark ? '#ffffff' : '#17130f' }}>{score.toFixed(1)}</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: dark ? '#a89a86' : '#8a7d6b', marginTop: '0.15rem' }}>/10</div>
          </div>
        </div>
      </div>
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: dark ? '#d8cfc4' : '#8a7d6b' }}>Our Score</p>
        <p
          role="img"
          aria-label={`Our score ${stars.toFixed(1)} out of 5 stars`}
          title={`Our score: ${stars.toFixed(1)} out of 5 stars`}
          style={{ margin: '0.35rem 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <span aria-hidden="true" style={{ position: 'relative', display: 'inline-block', fontSize: '1.3rem', lineHeight: 1, letterSpacing: '0.18em', color: dark ? '#4a4036' : '#ddd2c2' }}>
            ★★★★★
            <span style={{ position: 'absolute', left: 0, top: 0, width: `${stars * 20}%`, overflow: 'hidden', whiteSpace: 'nowrap', color: '#fb923c' }}>★★★★★</span>
          </span>
          <span style={{ fontWeight: 900, fontSize: '1rem', color: dark ? '#ffffff' : '#17130f' }}>{stars.toFixed(1)}/5</span>
        </p>
        <p style={{ margin: '0.4rem 0 0', fontSize: '0.95rem', color: dark ? '#d8cfc4' : '#6b5f4f' }}>{pct}% of the way to a perfect 10.</p>
      </div>
    </div>
  );
}

/** Design 8 Award Ribbon buy box + round score ring + stars.
 *  Inline styles throughout so no article.css can restyle it. */
export function AwardBuyBox({
  name, badge, score, summary, price, priceLabel, href, buyLabel, note, reviewHref, reviewLabel, image, imageAlt,
}: {
  name: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  score: number;
  summary: string;
  price: string;
  priceLabel?: string;
  href: string;
  buyLabel?: string;
  note?: string;
  reviewHref?: string;
  reviewLabel?: string;
}) {
  return (
    <div
      className="award-buybox"
      aria-label={`Buy ${name}`}
      title={`${name} — our score, price and where to buy`}
      style={{
        position: 'relative', background: '#17130f', color: '#ffffff',
        borderRadius: '20px', padding: '2.7rem 1.75rem 1.75rem',
        marginTop: '1.5rem', boxSizing: 'border-box', maxWidth: '100%',
        boxShadow: '0 18px 40px rgba(23,19,15,0.22)',
      }}
    >
      {badge ? (
        <span
          title={`Award: ${badge}`}
          style={{
            position: 'absolute', top: 0, left: '1.75rem',
            background: '#c2410c', color: '#ffffff',
            padding: '0.5rem 1rem', borderRadius: '0 0 12px 12px',
            fontSize: '0.78rem', fontWeight: 900, letterSpacing: '0.09em',
            textTransform: 'uppercase', lineHeight: 1.25, maxWidth: 'calc(100% - 3.5rem)',
          }}
        >
          {badge}
        </span>
      ) : null}
      <div className="award-buybox-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem', alignItems: 'stretch' }}>
        {image ? (
          <div className="award-buybox-media-wrap">
            <a
              className="award-buybox-media"
              href={href}
              target="_blank"
              rel="sponsored nofollow noopener"
              title={`See the ${name} on Amazon — opens Amazon in a new tab (affiliate link)`}
              aria-label={`See the ${name} on Amazon`}
            >
              <img src={image} alt={imageAlt ?? `${name} air fryer`} title={imageAlt ?? `${name} air fryer`} width={800} height={800} loading="lazy" />
            </a>
            <p className="award-buybox-name" title={name}>{name}</p>
          </div>
        ) : null}
        <div style={{ flex: '1 1 300px', minWidth: 'min(260px, 100%)' }}>
          <AwardScoreRing score={score} />
          <p style={{ margin: '1.25rem 0 0', color: '#e8e0d4', lineHeight: 1.65, fontSize: '1rem' }}>{summary}</p>
        </div>
        <div style={{ flex: '0 1 340px', minWidth: 'min(260px, 100%)' }}>
          <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#d8cfc4' }}>
            {priceLabel ?? 'Price · checked Dec 2026'}
          </p>
          <p aria-label={`Price ${price}`} style={{ margin: '0.4rem 0 1rem', fontSize: '2.4rem', fontWeight: 900, lineHeight: 1.05, color: '#ffffff' }}>{price}</p>
          <BuyButton
            href={href}
            big
            label={buyLabel ?? 'Check Price on Amazon'}
            title={`Check the current Amazon price for ${name} — opens Amazon in a new tab (affiliate link)`}
          />
          {note ? <p style={{ margin: '0.9rem 0 0', fontSize: '0.85rem', lineHeight: 1.55, color: '#d8cfc4' }}>{note}</p> : null}
          {reviewHref ? (
            <p style={{ margin: '0.7rem 0 0' }}>
              <Link
                href={reviewHref}
                title={`Read the full ${name} review`}
                style={{ color: '#fb923c', fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: '4px' }}
              >
                {reviewLabel ?? `Read the full ${name} review`} →
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
