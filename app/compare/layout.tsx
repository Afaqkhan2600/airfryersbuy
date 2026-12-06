import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/seo';

// The Compare page itself is a client component ('use client' for the
// region switcher), so it cannot export metadata. This layout supplies it.
export const metadata: Metadata = siteMetadata({
  title: 'Compare Air Fryers Side by Side — UK & USA (2027)',
  description:
    'Compare every ranked air fryer side by side — scores, capacity, power and prices for the UK and USA. Pick the right model in minutes.',
  path: '/compare',
  keywords: [
    'compare air fryers',
    'air fryer comparison',
    'best air fryer comparison',
    'air fryer side by side',
  ],
});

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
