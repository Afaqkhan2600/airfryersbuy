import { airfryers } from '@/data/airfryers';
import { SITE_URL } from '@/lib/site';

const UTILITY_PAGES = new Set([
  '/about',
  '/contact',
  '/privacy-policy',
  '/affiliate-disclosure',
]);

export default function sitemap() {
  const base = SITE_URL;
  const staticPages = [
    '',
    '/eu',
    '/best-air-fryers-eu',
    '/best-air-fryers-uk',
    '/best-air-fryers-usa',
    '/best-budget-air-fryer',
    '/best-ninja-air-fryer',
    '/best-air-fryer-for-family-of-4',
    '/best-dual-basket-air-fryer',
    '/best-glass-air-fryer',
    '/ninja-vs-cosori-air-fryer',
    '/how-to-use-an-air-fryer',
    '/compare',
    '/buying-guide',
    '/how-we-test',
    '/about',
    '/contact',
    '/privacy-policy',
    '/affiliate-disclosure',
  ];
  const now = new Date();
  return [
    ...staticPages.map((p) => {
      if (p === '') return { url: `${base}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 1 };
      if (UTILITY_PAGES.has(p))
        return { url: `${base}${p}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 };
      return { url: `${base}${p}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 };
    }),
    ...airfryers.map((p) => ({
      url: `${base}/reviews/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
