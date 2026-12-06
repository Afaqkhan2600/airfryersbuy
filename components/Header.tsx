'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RegionToggle } from './ui';

const NAV = [
  { label: 'Best UK', href: '/best-air-fryers-uk' },
  { label: 'Best USA', href: '/best-air-fryers-usa' },
  { label: 'Compare', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide' },
  { label: 'How to Use', href: '/how-to-use-an-air-fryer' },
  { label: 'How We Test', href: '/how-we-test' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="display min-w-0 shrink-0 text-base sm:text-xl">
          AirFryers<span className="text-accent">Buy</span>
          <span className="ml-1 hidden text-[10px] font-bold tracking-[0.25em] text-neutral-500 sm:inline">.COM</span>
        </Link>
        <nav className="hidden items-center gap-5 text-[13px] font-bold uppercase tracking-wide lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-accent">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <RegionToggle />
          <button
            type="button"
            className="shrink-0 border-2 border-ink px-2 py-1.5 text-xs font-extrabold uppercase sm:px-3 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t-2 border-ink bg-white px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="space-y-2 text-sm font-bold uppercase tracking-wide">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block py-1 hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" onClick={() => setOpen(false)} className="block py-1 hover:text-accent">About</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="display text-2xl">
            AirFryers<span className="text-accent">Buy</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
            Ranked, tested and honest. We compare the best air fryers to buy in the UK and the USA —
            so you can pick one in minutes, not hours.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases. Prices checked
            Dec 2026 — check current price on Amazon before buying.
          </p>
        </div>
        <div>
          <p className="eyebrow text-neutral-400">Rankings</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            <li><Link href="/best-air-fryers-uk" className="hover:text-accent">Best Air Fryers UK</Link></li>
            <li><Link href="/best-air-fryers-usa" className="hover:text-accent">Best Air Fryers USA</Link></li>
            <li><Link href="/compare" className="hover:text-accent">Compare All</Link></li>
            <li><Link href="/buying-guide" className="hover:text-accent">Buying Guide</Link></li>
            <li><Link href="/how-to-use-an-air-fryer" className="hover:text-accent">How to Use an Air Fryer</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-neutral-400">About</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            <li><Link href="/how-we-test" className="hover:text-accent">How We Test</Link></li>
            <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
            <li><Link href="/affiliate-disclosure" className="hover:text-accent">Affiliate Disclosure</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-accent">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-500">
          <span>© 2026 AirFryersBuy.com — All rights reserved.</span>
          <span>UK &amp; USA · Updated Dec 2026</span>
        </div>
      </div>
    </footer>
  );
}
