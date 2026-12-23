'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useRegion } from '@/lib/region';
import {
  bestByCountry,
  bestByNeed,
  featuredGuide,
  guidesNav,
  footerRankings,
  footerGuides,
  footerAbout,
  type SiteLink,
} from '@/lib/site-links';

// Design 1B — Mega Menu Premium, black background.
// Top bar stays at four doors forever: Best Air Fryers (mega menu),
// Guides (dropdown), Compare, How We Test + the UK | USA | EU toggle.
// New guides go inside the menus and the footer, never in the top bar.

type MenuId = 'best' | 'guides';

function RegionToggle1B() {
  const { region, setRegion } = useRegion();
  const router = useRouter();
  const pathname = usePathname();
  // EU is a real region now: clicking EU sets the region AND opens the
  // EU homepage (/eu). UK / USA set the region and open the main homepage,
  // so the prices, rankings and Amazon links always match the button.
  const onEuPage = pathname === '/eu' || pathname === '/best-air-fryers-eu';
  const activeRegion = onEuPage ? 'eu' : region;

  const options = [
    { id: 'uk', label: 'UK', prefix: 'GB' },
    { id: 'us', label: 'USA', prefix: 'US' },
    { id: 'eu', label: 'EU', prefix: '' },
  ] as const;

  return (
    <div className="inline-flex shrink-0 border-2 border-white" role="group" aria-label="Choose region">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={activeRegion === o.id}
          title={
            o.id === 'eu'
              ? 'EU homepage — EUR prices, EU models'
              : o.id === 'uk'
                ? 'UK homepage — GBP prices, UK models'
                : 'USA homepage — USD prices, US models'
          }
          onClick={() => {
            setRegion(o.id);
            router.push(o.id === 'eu' ? '/eu' : '/');
          }}
          className={`px-2 py-1.5 text-[11px] font-extrabold uppercase tracking-widest transition sm:px-3 sm:text-xs ${
            activeRegion === o.id ? 'bg-white text-ink' : 'bg-transparent text-white hover:text-[#FDBA74]'
          }`}
        >
          {o.prefix && <span className="mr-1 hidden opacity-60 md:inline">{o.prefix}</span>}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function MegaLink({ link, onNavigate }: { link: SiteLink; onNavigate: () => void }) {
  return (
    <Link
      href={link.href}
      title={link.title ?? link.label}
      onClick={onNavigate}
      className="block rounded-lg px-2.5 py-2 text-[15px] font-bold leading-snug text-white transition hover:bg-[#2A241E] hover:text-[#FDBA74] focus-visible:bg-[#2A241E] focus-visible:text-[#FDBA74] focus-visible:outline-none"
    >
      {link.label}
      {link.note && (
        <span className="mt-0.5 block text-[13px] font-medium leading-snug text-[#CFC5B8]">{link.note}</span>
      )}
    </Link>
  );
}

export function Header() {
  const { region } = useRegion();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const bestButtonRef = useRef<HTMLButtonElement>(null);
  const guidesButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // A menu opened by hover gets "pinned" by the first click, so clicking
  // the button never slams it shut while the mouse is still on it.
  const pinnedRef = useRef<MenuId | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  const openNow = (id: MenuId) => {
    cancelClose();
    setOpenMenu(id);
  };
  // 350ms grace period: crossing the small gap between the button and
  // the panel (or a slightly diagonal mouse path) must not close the
  // menu before the pointer reaches the links. Entering the panel or
  // the button again cancels the timer via openNow.
  const scheduleClose = (id: MenuId) => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      if (pinnedRef.current !== id) {
        setOpenMenu((v) => (v === id ? null : v));
      }
    }, 350);
  };

  useEffect(() => cancelClose, []);

  // Close dropdowns on outside click or Escape (focus back to the button).
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        cancelClose();
        pinnedRef.current = null;
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      cancelClose();
      pinnedRef.current = null;
      setOpenMenu(null);
      (openMenu === 'best' ? bestButtonRef : guidesButtonRef).current?.focus();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const toggleMenu = (id: MenuId) => {
    cancelClose();
    if (openMenu !== id) {
      pinnedRef.current = null;
      setOpenMenu(id);
    } else if (pinnedRef.current === id) {
      pinnedRef.current = null;
      setOpenMenu(null);
    } else {
      // Already open from hover: first click pins it open instead of
      // closing it under the mouse. Second click closes.
      pinnedRef.current = id;
    }
  };
  const closeAll = () => {
    cancelClose();
    pinnedRef.current = null;
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const navButtonClass =
    'flex items-center gap-1.5 py-2 uppercase tracking-wide text-white transition hover:text-[#FDBA74] focus-visible:text-[#FDBA74] focus-visible:outline-none';
  const chevron = (id: MenuId) => (
    <span aria-hidden className={`text-[9px] transition-transform ${openMenu === id ? 'rotate-180' : ''}`}>
      ▼
    </span>
  );

  return (
    <header ref={headerRef} className="relative z-50 border-b-[3px] border-accent bg-ink text-white">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4">
        <Link href={region === 'eu' ? '/eu' : '/' } title={region === 'eu' ? 'AirFryersBuy EU homepage — EUR prices and EU models' : 'AirFryersBuy homepage — best air fryers ranked for the UK, USA and EU'} onClick={closeAll} className="display min-w-0 shrink-0 text-sm text-white sm:text-xl">
          AirFryers<span className="text-accent">Buy</span>
          <span className="ml-1 hidden text-[10px] font-bold tracking-[0.25em] text-neutral-400 sm:inline">.COM</span>
        </Link>

        <nav className="hidden items-center gap-6 text-[13px] font-extrabold lg:flex" aria-label="Main">
          {/* Best Air Fryers — mega menu, panel anchors to the full bar */}
          <div
            onMouseEnter={() => openNow('best')}
            onMouseLeave={() => scheduleClose('best')}
            onFocus={() => openNow('best')}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose('best');
            }}
          >
            <button
              ref={bestButtonRef}
              type="button"
              className={navButtonClass}
              title="Best air fryers by country and by need"
              aria-expanded={openMenu === 'best'}
              aria-haspopup="true"
              aria-controls="mega-best"
              onClick={() => toggleMenu('best')}
            >
              Best Air Fryers {chevron('best')}
            </button>
            {openMenu === 'best' && (
              <div
                id="mega-best"
                className="pointer-events-auto absolute inset-x-4 top-[calc(100%-12px)] z-[90] pt-3"
              >
                <div className="grid grid-cols-[minmax(200px,1fr)_minmax(200px,1fr)_minmax(260px,1.2fr)] gap-6 rounded-2xl border border-[#3A332B] bg-[#1D1915] p-6 normal-case tracking-normal shadow-[0_26px_56px_rgba(0,0,0,0.42)]">
                <div className="min-w-0">
                  <p className="mb-2 px-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FDBA74]">
                    By Country
                  </p>
                  {bestByCountry.map((l) => (
                    <MegaLink key={l.href} link={l} onNavigate={closeAll} />
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="mb-2 px-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FDBA74]">
                    By Need
                  </p>
                  {bestByNeed.map((l) => (
                    <MegaLink key={l.href} link={l} onNavigate={closeAll} />
                  ))}
                </div>
                <div className="min-w-0 rounded-xl bg-accent p-5 text-white">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFE4C7]">
                    {featuredGuide.eyebrow}
                  </p>
                  <p className="mt-2 text-xl font-extrabold leading-tight">{featuredGuide.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FFF3E8]">{featuredGuide.text}</p>
                  <Link
                    href={featuredGuide.href}
                    title={featuredGuide.linkTitle}
                    onClick={closeAll}
                    className="mt-4 inline-block rounded-lg bg-white px-4 py-2.5 text-sm font-extrabold text-accent transition hover:bg-[#FFF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {featuredGuide.cta} <span aria-hidden>→</span>
                  </Link>
                </div>
                </div>
              </div>
            )}
          </div>

          {/* Guides — simple dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openNow('guides')}
            onMouseLeave={() => scheduleClose('guides')}
            onFocus={() => openNow('guides')}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose('guides');
            }}
          >
            <button
              ref={guidesButtonRef}
              type="button"
              className={navButtonClass}
              title="Air fryer guides — buying guide and how to use"
              aria-expanded={openMenu === 'guides'}
              aria-haspopup="true"
              aria-controls="menu-guides"
              onClick={() => toggleMenu('guides')}
            >
              Guides {chevron('guides')}
            </button>
            {openMenu === 'guides' && (
              <div
                id="menu-guides"
                className="pointer-events-auto absolute left-0 top-[calc(100%-8px)] z-[90] pt-2"
              >
                <div className="min-w-[270px] rounded-2xl border border-[#3A332B] bg-[#1D1915] p-3 normal-case tracking-normal shadow-[0_22px_50px_rgba(0,0,0,0.42)]">
                <p className="px-2.5 pb-1 pt-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FDBA74]">
                  Learn
                </p>
                {guidesNav.map((l) => (
                  <MegaLink key={l.href} link={l} onNavigate={closeAll} />
                ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/compare" title="Compare all air fryers side by side — scores, size and price" onClick={closeAll} className="py-2 uppercase tracking-wide transition hover:text-[#FDBA74]">
            Compare
          </Link>
          <Link href="/how-we-test" title="How we test and rank air fryers" onClick={closeAll} className="py-2 uppercase tracking-wide transition hover:text-[#FDBA74]">
            How We Test
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <RegionToggle1B />
          <button
            type="button"
            className="shrink-0 border-2 border-white px-2 py-1.5 text-xs font-extrabold uppercase text-white transition hover:text-[#FDBA74] sm:px-3 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            title="Open or close the menu"
          >
            Menu
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" className="max-h-[80vh] overflow-y-auto border-t border-[#3A332B] bg-ink px-4 py-4 lg:hidden" aria-label="Mobile">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FDBA74]">Best Air Fryers</p>
          <ul className="mt-1">
            {[...bestByCountry, ...bestByNeed].map((l) => (
              <li key={l.href}>
                <MegaLink link={l} onNavigate={closeAll} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FDBA74]">Guides</p>
          <ul className="mt-1">
            {guidesNav.map((l) => (
              <li key={l.href}>
                <MegaLink link={l} onNavigate={closeAll} />
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-1 border-t border-[#3A332B] pt-3 text-sm font-extrabold uppercase tracking-wide">
            <li>
              <Link href="/compare" title="Compare all air fryers side by side — scores, size and price" onClick={closeAll} className="block py-1.5 hover:text-[#FDBA74]">Compare</Link>
            </li>
            <li>
              <Link href="/how-we-test" title="How we test and rank air fryers" onClick={closeAll} className="block py-1.5 hover:text-[#FDBA74]">How We Test</Link>
            </li>
            <li>
              <Link href="/about" title="About AirFryersBuy — who we are and how we rank" onClick={closeAll} className="block py-1.5 hover:text-[#FDBA74]">About</Link>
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
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="display text-2xl">
            AirFryers<span className="text-accent">Buy</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
            Ranked, tested and honest. We compare the best air fryers to buy in the UK, the USA and the EU —
            so you can pick one in minutes, not hours.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            As an Amazon Associate, AirFryersBuy.com earns from qualifying purchases. Prices checked
            Dec 2026 — check current price on Amazon before buying.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow text-neutral-400">Rankings</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {footerRankings.map((n) => (
              <li key={n.href}><Link href={n.href} title={n.title ?? n.label} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow text-neutral-400">Guides</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {footerGuides.map((n) => (
              <li key={n.href}><Link href={n.href} title={n.title ?? n.label} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow text-neutral-400">About</p>
          <ul className="mt-3 space-y-2 text-sm font-bold">
            {footerAbout.map((n) => (
              <li key={n.href}><Link href={n.href} title={n.title ?? n.label} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-500">
          <span>© 2026 AirFryersBuy.com — All rights reserved.</span>
          <span>UK &amp; USA &amp; EU · Updated Dec 2026</span>
        </div>
      </div>
    </footer>
  );
}
