import type { Metadata } from 'next';
import { SITE_URL } from './site';

export function siteMetadata(opts: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  /** hreflang map, e.g. { 'en-GB': ukUrl, 'en-US': usUrl, 'x-default': homeUrl } */
  languages?: Record<string, string>;
}): Metadata {
  const url = `${SITE_URL}${opts.path ?? '/'}`;
  // Default OG image is the Best Air Fryer UK 2027 featured image. Pages that
  // pass their own ogImage use that instead; pages that pass none keep working
  // unchanged except for gaining this default image in their metadata.
  const ogImage =
    opts.ogImage ?? 'https://airfryersbuy.com/images/Best-AirFryers-To-Buy-In-The-UK-2027.webp';
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url, languages: opts.languages },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: 'AirFryersBuy.com',
      type: 'website',
      locale: 'en_GB',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'Best Air Fryer UK 2027 — top 7 ranked air fryers',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [ogImage],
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
    ...(product.stars > 0 && product.reviewCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.stars,
            bestRating: 5,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
    review: {
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: product.rating, bestRating: 10 },
      author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
      reviewBody: product.summary,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: product.priceLabel.startsWith('$') ? 'USD' : product.priceLabel.startsWith('€') ? 'EUR' : 'GBP',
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
  path: string,
  ogImage?: string
): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const image =
    ogImage ?? 'https://airfryersbuy.com/images/Best-AirFryers-To-Buy-In-The-UK-2027.webp';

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
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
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
