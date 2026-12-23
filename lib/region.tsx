'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Region } from '@/data/airfryers';

interface RegionContextValue {
  region: Region;
  setRegion: (r: Region) => void;
  currency: string;
  label: string;
}

const RegionContext = createContext<RegionContextValue>({
  region: 'us',
  setRegion: () => {},
  currency: '$',
  label: 'USA',
});

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegionState] = useState<Region>('us');

  useEffect(() => {
    try {
      // The EU homepage / guide always mean EU, whatever was saved before.
      const path = window.location.pathname;
      if (path === '/eu' || path.startsWith('/eu/') || path === '/best-air-fryers-eu') {
        setRegionState('eu');
        window.localStorage.setItem('afb-region', 'eu');
        return;
      }
      const saved = window.localStorage.getItem('afb-region');
      if (saved === 'uk' || saved === 'us' || saved === 'eu') {
        setRegionState(saved);
        return;
      }
      // No saved choice yet: auto-detect from the visitor's timezone.
      // Americas -> USA, London/Dublin -> UK, rest of Europe -> EU.
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const lang = window.navigator.language || '';
      if (tz.startsWith('America/') || lang === 'en-US') setRegionState('us');
      else if (tz === 'Europe/London' || tz === 'Europe/Dublin' || lang === 'en-GB') setRegionState('uk');
      else if (tz.startsWith('Europe/')) setRegionState('eu');
      else setRegionState('uk');
    } catch {
      /* ignore */
    }
  }, []);

  const setRegion = (r: Region) => {
    setRegionState(r);
    try {
      window.localStorage.setItem('afb-region', r);
    } catch {
      /* ignore */
    }
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        setRegion,
        currency: region === 'uk' ? '£' : region === 'eu' ? '€' : '$',
        label: region === 'uk' ? 'UK' : region === 'eu' ? 'EU' : 'USA',
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
