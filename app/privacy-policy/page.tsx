import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Privacy Policy — AirFryersBuy.com',
  description: 'Privacy policy for AirFryersBuy.com — what data we collect, cookies, analytics and your rights.',
  path: '/privacy-policy',
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      <h1 className="display mt-6 text-4xl sm:text-6xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-neutral-500">Last updated: December 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed text-neutral-600">
        <section>
          <h2 className="display text-xl text-ink">01 — What we collect</h2>
          <p className="mt-2">We collect very little. If you email us, we keep your email address to reply. If analytics are enabled, we collect anonymous usage data (pages visited, approximate location) — no names, no payment details, ever.</p>
        </section>
        <section>
          <h2 className="display text-xl text-ink">02 — Cookies &amp; affiliate links</h2>
          <p className="mt-2">Links to Amazon may set cookies so Amazon can tell that a purchase came from this site and pay us a commission. Amazon’s own privacy policy applies once you leave this site. We do not sell your data to anyone.</p>
        </section>
        <section>
          <h2 className="display text-xl text-ink">03 — Your rights</h2>
          <p className="mt-2">You can ask us to delete any email you have sent us at any time by emailing hello@airfryersbuy.com. If you are in the UK or EU, you have rights under UK GDPR / GDPR, including access, correction and erasure.</p>
        </section>
        <section>
          <h2 className="display text-xl text-ink">04 — Changes</h2>
          <p className="mt-2">We may update this policy as the site changes. The date at the top shows the latest version.</p>
        </section>
      </div>
    </div>
  );
}
