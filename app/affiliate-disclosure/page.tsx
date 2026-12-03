import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Affiliate Disclosure — AirFryersBuy.com',
  description: 'Affiliate disclosure for AirFryersBuy.com — we earn from qualifying purchases through Amazon links, at no extra cost to you.',
  path: '/affiliate-disclosure',
});

export default function AffiliatePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Affiliate Disclosure' }]} />
      <h1 className="display mt-6 text-4xl sm:text-6xl">Affiliate<br />Disclosure</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-neutral-600">
        <p className="text-lg">
          <strong className="text-ink">AirFryersBuy.com is a participant in the Amazon Associates
          Program</strong> (UK and US), an affiliate advertising program designed to provide a means
          for sites to earn advertising fees by advertising and linking to Amazon.co.uk and Amazon.com.
        </p>
        <p>
          As an Amazon Associate, we earn from qualifying purchases made through links on this site —
          at no extra cost to you. Clicking a “Check Price on Amazon” button and buying does not
          change the price you pay.
        </p>
        <p>
          <strong className="text-ink">Our rankings are not for sale.</strong> Affiliate commission
          never affects our scores, our #1 pick, or which products we include. A product that pays a
          higher commission does not rank higher. See <a href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">How We Test</a> for
          how scores are calculated.
        </p>
        <p>
          Prices on this site were checked in Dec 2026 and change frequently. Always check the
          current price on Amazon before buying.
        </p>
      </div>
    </div>
  );
}
