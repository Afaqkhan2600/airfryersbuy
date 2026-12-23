import Link from 'next/link';
import { useRegion } from '@/lib/region';

export function RatingStars({ stars, size = 'text-base' }: { stars: number; size?: string }) {
  const full = Math.round(stars);
  return (
    <span className={`inline-flex items-center gap-0.5 ${size}`} aria-label={`${stars} out of 5 stars`}>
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
      <div className="score-track w-full" role="img" aria-label={`Score ${score} out of 10`}>
        <div className="score-fill" style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

export function BuyButton({
  href,
  label = 'Check Price on Amazon',
  big = false,
}: {
  href: string;
  label?: string;
  big?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`inline-flex items-center justify-center gap-2 bg-accent font-extrabold uppercase tracking-wide text-white transition hover:bg-accent-dark ${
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
