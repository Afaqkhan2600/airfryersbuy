import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';

export const metadata: Metadata = siteMetadata({
  title: 'Contact AirFryersBuy.com',
  description: 'Contact AirFryersBuy.com — corrections, suggestions, or a model you would like us to review.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <h1 className="display mt-6 text-4xl sm:text-6xl">Contact</h1>
      <p className="mt-6 text-lg leading-relaxed text-neutral-600">
        Spotted a wrong price, a model we should review, or a mistake in a review? Tell us — we
        correct errors quickly.
      </p>
      <div className="mt-8 border-2 border-ink p-6 shadow-hard">
        <p className="eyebrow text-accent">Email</p>
        <p className="mt-2 text-xl font-black">hello@airfryersbuy.com</p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          Replace this address with your real inbox before launch, and set the contact form
          endpoint in <code className="bg-smoke px-1">.env.local</code> (see README.md). We aim to
          reply within 2 working days.
        </p>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-neutral-600">
        For press, partnerships or affiliate enquiries, use the same address with the subject
        “Partnership”.
      </p>
    </div>
  );
}
