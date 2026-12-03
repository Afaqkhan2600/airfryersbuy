import type { Metadata } from 'next';
import { SITE_URL } from './site';

export function siteMetadata(opts: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${opts.path ?? '/'}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: 'AirFryersBuy.com',
      type: 'website',
      locale: 'en_GB',
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
    },
    robots: { index: true, follow: true },
  };
}

export function productJsonLd(product: {
  name: string;
  brand: string;
  slug: string;
  rating: number;
  stars: number;
  reviewCount: number;
  priceLabel: string;
  summary: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    brand: { '@type': 'Brand', name: product.brand },
    description: product.summary,
    url: `${SITE_URL}/reviews/${product.slug}`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.stars,
      bestRating: 5,
      reviewCount: product.reviewCount,
    },
    review: {
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: product.rating, bestRating: 10 },
      author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
      reviewBody: product.summary,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: product.priceLabel.startsWith('$') ? 'USD' : 'GBP',
      availability: 'https://schema.org/InStock',
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}


export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = new URL(path, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'AirFryersBuy.com',
      type: 'website',
      locale: 'en_GB',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
