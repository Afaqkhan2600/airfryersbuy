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
      const saved = window.localStorage.getItem('afb-region');
      if (saved === 'uk' || saved === 'us') {
        setRegionState(saved);
        return;
      }
      // No saved choice yet: auto-detect from the visitor's timezone / language.
      // US timezones or en-US -> USA, everything else -> UK.
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const lang = window.navigator.language || '';
      if (tz.startsWith('America/') || lang === 'en-US') setRegionState('us');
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
        currency: region === 'uk' ? '£' : '$',
        label: region === 'uk' ? 'UK' : 'USA',
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
