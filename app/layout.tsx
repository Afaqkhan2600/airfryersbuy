import type { Metadata } from 'next';
import './globals.css';
import { RegionProvider } from '@/lib/region';
import { Header, Footer } from '@/components/Header';
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://airfryersbuy.com'),
  title: {
    default: 'AirFryersBuy.com — Best Air Fryers to Buy in the UK & USA (2027)',
    template: '%s | AirFryersBuy.com',
  },
  description:
    'Ranked, tested and honest reviews of the best air fryers to buy in the UK and USA. Clear scores, prices and Amazon links — pick the right one in minutes.',
  alternates: { canonical: 'https://airfryersbuy.com/' },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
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
        <Script id="statcounter-vars" strategy="afterInteractive">
  {`var sc_project=13380137; var sc_invisible=1; var sc_security="d9c6e33b";`}
</Script>
<Script
  id="statcounter"
  src="https://www.statcounter.com/counter/counter.js"
  strategy="afterInteractive"
/>
<noscript>
  <div className="statcounter">
    <a title="website statistics" href="https://statcounter.com/" target="_blank" rel="noopener noreferrer">
      <img
        className="statcounter"
        src="https://c.statcounter.com/13380137/0/d9c6e33b/1/"
        alt="website statistics"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </a>
  </div>
</noscript>
      </body>
    </html>
  );
}
