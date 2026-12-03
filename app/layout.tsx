import type { Metadata } from 'next';
import './globals.css';
import { RegionProvider } from '@/lib/region';
import { Header, Footer } from '@/components/Header';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://airfryersbuy.com'),
  title: {
    default: 'AirFryersBuy.com — Best Air Fryers to Buy in the UK & USA (2026)',
    template: '%s | AirFryersBuy.com',
  },
  description:
    'Ranked, tested and honest reviews of the best air fryers to buy in the UK and USA. Clear scores, prices and Amazon links — pick the right one in minutes.',
  alternates: { canonical: 'https://airfryersbuy.com/' },
  openGraph: {
    siteName: 'AirFryersBuy.com',
    type: 'website',
    locale: 'en_GB',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <RegionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </RegionProvider>
      </body>
    </html>
  );
}
