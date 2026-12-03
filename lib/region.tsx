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
  region: 'uk',
  setRegion: () => {},
  currency: '£',
  label: 'UK',
});

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegionState] = useState<Region>('uk');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('afb-region');
      if (saved === 'uk' || saved === 'us') setRegionState(saved);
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
