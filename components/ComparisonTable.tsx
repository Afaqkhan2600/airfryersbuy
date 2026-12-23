import Link from 'next/link';
import type { AirFryer, Region } from '@/data/airfryers';
import { getBuyUrl, getPrice } from '@/data/airfryers';
import { BuyButton } from './ui';
import { ProductPhoto } from './ProductCard';

export function ComparisonTable({ products, region }: { products: AirFryer[]; region: Region }) {
  const sorted = [...products].sort((a, b) => b.rating - a.rating);
  return (
    <div className="w-full max-w-full overflow-x-auto border-2 border-ink">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-ink text-white">
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">#</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Photo</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Air Fryer</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Score</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Capacity</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Power</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Price</th>
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">Buy</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((p, i) => (
            <tr key={p.slug} className="border-t border-line hover:bg-smoke">
              <td className="px-4 py-3"><span className="rank-number rank-number--solid text-3xl">{String(i + 1).padStart(2, '0')}</span></td>
              <td className="px-2 py-3">
                <ProductPhoto product={p} size="thumb" />
              </td>
              <td className="px-4 py-3">
                <Link href={`/reviews/${p.slug}`} title={`Read our full ${p.name} review — score, pros, cons and price`} className="font-extrabold hover:text-accent">{p.name}</Link>
                <span className="block text-xs text-neutral-500">{p.bestFor}</span>
              </td>
              <td className="px-4 py-3">
                <span className="font-black">{p.rating.toFixed(1)}/10</span>
                <span className="score-track mt-1 block w-20"><span className="score-fill block" style={{ width: `${p.rating * 10}%` }} /></span>
              </td>
              <td className="px-4 py-3">{p.capacity}</td>
              <td className="px-4 py-3">{p.power}</td>
              <td className="px-4 py-3 font-black">{getPrice(p, region)}</td>
              <td className="px-4 py-3">
                <BuyButton href={getBuyUrl(p, region)} label="Check Price" title={`Check the current Amazon price for ${p.name} — opens Amazon in a new tab (affiliate link)`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="pros-cons pc-d3" aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', alignItems: 'start' }}>
      <section className="pros-box pc-d3-box" title="Pros — the good stuff" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✓</span><div style={{ minWidth: 0 }}><h3 style={{ color: '#15803d', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Pros</h3><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The good stuff</p></div><span title={`${pros.length} ${pros.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#16a34a', border: '1.5px solid #16a34a', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{pros.length} {pros.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#16a34a', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{pros.map((p) => <li key={p} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span style={{ minWidth: 0 }}>{p}</span></li>)}</ul>
      </section>
      <section className="cons-box pc-d3-box" title="Cons — the trade-offs" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✕</span><div style={{ minWidth: 0 }}><h3 style={{ color: '#b91c1c', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Cons</h3><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The trade-offs</p></div><span title={`${cons.length} ${cons.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#dc2626', border: '1.5px solid #dc2626', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{cons.length} {cons.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#dc2626', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{cons.map((c) => <li key={c} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span style={{ minWidth: 0 }}>{c}</span></li>)}</ul>
      </section>
    </div>
  );
}

export function VerdictBox({ verdict, productName }: { verdict: string; productName: string }) {
  return (
    <section className="border-2 border-ink bg-smoke p-6 shadow-hard" aria-label={`Our verdict on ${productName}`}>
      <p className="eyebrow text-accent">Our verdict</p>
      <p className="mt-2 text-lg font-bold leading-relaxed">{verdict}</p>
    </section>
  );
}
