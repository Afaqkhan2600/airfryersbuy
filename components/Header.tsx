'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RegionToggle } from './ui';
import { mainNav, footerRankings, footerAbout } from '@/lib/site-links';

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
          {mainNav.map((n) => (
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
            {mainNav.map((n) => (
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
            {footerRankings.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-neutral-400">About</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {footerAbout.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>
            ))}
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
