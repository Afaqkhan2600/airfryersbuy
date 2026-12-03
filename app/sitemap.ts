import { airfryers } from '@/data/airfryers';
import { SITE_URL } from '@/lib/site';

export default function sitemap() {
  const base = SITE_URL;
  const staticPages = [
    '',
    '/best-air-fryers-uk',
    '/best-air-fryers-usa',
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
    ...staticPages.map((p) => ({ url: `${base}${p || '/'}`, lastModified: now, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8 })),
    ...airfryers.map((p) => ({
      url: `${base}/reviews/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
