import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'About AirFryersBuy.com',
  description: 'About AirFryersBuy.com — ranked, tested and honest reviews of the best air fryers to buy in the UK and USA.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <h1 className="display mt-6 text-4xl sm:text-6xl">About<br />AirFryersBuy</h1>
      <p className="mt-6 text-lg leading-relaxed text-neutral-600">
        AirFryersBuy.com exists to answer one question, fast: <strong className="text-ink">which air
        fryer should I buy?</strong>
      </p>
      <p className="mt-4 leading-relaxed text-neutral-600">
        We rank the best air fryers to buy in the UK and the USA, score them out of 10 using the
        same tests, and show you the price and where to buy — without making you read 3,000 words
        first. If a fryer is #1, it is #1 because it scored highest, not because it paid to be there.
      </p>
      <h2 className="display mt-10 text-3xl">How our rankings work</h2>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Every model is scored the same way, on six tests: chips (25%), chicken and everyday food
        (25%), ease of use (15%), cleaning (15%), noise, size and build (10%), and value (10%).
        The full method is on our <Link href="/how-we-test" className="font-bold underline underline-offset-4 hover:text-accent">How We Test</Link> page.
        Scores are editorial, built from published independent tests — BBC Good Food, Good
        Housekeeping Institute, Expert Reviews, RTINGS, Wirecutter, Serious Eats and others —
        plus owner feedback and manufacturer specifications. We do not run a lab of our own, and
        we do not pretend otherwise.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Where the experts disagree, we say so. There is no single overall winner in 2026: the
        labs split between Ninja, Cosori, Instant and Philips depending on what they tested, and
        our reviews report that split instead of hiding it. Where a model has no independent lab
        test, or a rating count could not be verified, the review says so. We do not invent
        tests, and we do not transfer praise from one model to another.
      </p>
      <h2 className="display mt-10 text-3xl">Why UK and USA are separate</h2>
      <p className="mt-4 leading-relaxed text-neutral-600">
        The models, prices and plugs are different in each country. The Cosori TurboBlaze in the
        UK is a 6-litre fryer; in the USA it is a 6-quart fryer with different voltage. The Ninja
        models are different too — the AF400UK and SL400UK in the UK, the AF141, AF181 and DZ901
        in the USA. That is why we keep two ranked lists: <Link href="/best-air-fryers-uk" className="font-bold underline underline-offset-4 hover:text-accent">Best Air Fryer UK 2027</Link> and{' '}
        <Link href="/best-air-fryers-usa" className="font-bold underline underline-offset-4 hover:text-accent">Best Air Fryer USA 2027</Link>.
        Compare models within your region on our <Link href="/compare" className="font-bold underline underline-offset-4 hover:text-accent">compare page</Link>, and
        use the <Link href="/buying-guide" className="font-bold underline underline-offset-4 hover:text-accent">buying guide</Link> if you are not sure
        what size or type you need.
      </p>
      <h2 className="display mt-10 text-3xl">Prices and corrections</h2>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Prices on this site are snapshots, labelled with the month they were checked — Dec 2026
        for the current reviews. They change, sometimes a lot, so always check the current price
        on Amazon before you buy. If you spot a wrong price, a wrong model number or a mistake in
        a review, tell us via the <Link href="/contact" className="font-bold underline underline-offset-4 hover:text-accent">contact page</Link> — we
        correct errors quickly.
      </p>
      <h2 className="display mt-10 text-3xl">Affiliate honesty</h2>
      <p className="mt-4 leading-relaxed text-neutral-600">
        We are an Amazon affiliate site. When you buy through a link on this site, Amazon may pay
        us a small commission at no extra cost to you. That commission never changes our scores or
        rankings — see our <Link href="/affiliate-disclosure" className="font-bold underline underline-offset-4 hover:text-accent">affiliate disclosure</Link>.
        No manufacturer pays for a ranking, and no sponsored model is listed as a top pick.
      </p>
      <h2 className="display mt-10 text-3xl">Our promise</h2>
      <ul className="mt-4 space-y-3">
        {['Ranked by score, not by ads.', 'Prices labelled with the date they were checked.', 'Pros and cons on every review — including the cons.', 'UK and USA picks kept separate, because the models and prices are different.'].map((p) => (
          <li key={p} className="border-2 border-ink px-4 py-3 font-bold">— {p}</li>
        ))}
      </ul>
    </div>
  );
}
