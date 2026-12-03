import Link from 'next/link';
import type { AirFryer, Region } from '@/data/airfryers';
import { getBuyUrl, getPrice } from '@/data/airfryers';
import { BuyButton } from './ui';

export function ComparisonTable({ products, region }: { products: AirFryer[]; region: Region }) {
  const sorted = [...products].sort((a, b) => b.rating - a.rating);
  return (
    <div className="overflow-x-auto border-2 border-ink">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-ink text-white">
            <th className="px-4 py-3 font-extrabold uppercase tracking-wide">#</th>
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
    <div className="grid gap-4 md:grid-cols-2">
      <div className="border-2 border-ink p-5">
        <h3 className="eyebrow text-emerald-700">✓ Pros</h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {pros.map((p) => (<li key={p}>+ {p}</li>))}
        </ul>
      </div>
      <div className="border-2 border-ink p-5">
        <h3 className="eyebrow text-red-700">✕ Cons</h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {cons.map((c) => (<li key={c}>− {c}</li>))}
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
