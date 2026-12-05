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
                <Link href={`/reviews/${p.slug}`} className="font-extrabold hover:text-accent">{p.name}</Link>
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
                <BuyButton href={getBuyUrl(p, region)} label="Check Price" />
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
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <div className="min-w-0 overflow-hidden border-2 border-emerald-700">
        <h3 className="bg-emerald-700 px-5 py-3 text-sm font-extrabold uppercase tracking-widest text-white">
          ✓ Pros
        </h3>
        <ul className="space-y-3 p-5 text-sm leading-relaxed">
          {pros.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-black text-white" aria-hidden>✓</span>
              <span className="min-w-0">{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 overflow-hidden border-2 border-red-700">
        <h3 className="bg-red-700 px-5 py-3 text-sm font-extrabold uppercase tracking-widest text-white">
          ✕ Cons
        </h3>
        <ul className="space-y-3 p-5 text-sm leading-relaxed">
          {cons.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-700 text-xs font-black text-white" aria-hidden>✕</span>
              <span className="min-w-0">{c}</span>
            </li>
          ))}
        </ul>
      </div>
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
