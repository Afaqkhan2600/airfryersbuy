'use client';

import { useState } from 'react';
import { faqJsonLd } from '@/lib/seo';

export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items, withJsonLd = false }: { items: FaqItem[]; withJsonLd?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {withJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }}
        />
      )}
      <div className="divide-y-2 divide-ink border-y-2 border-ink">
        {items.map((item, i) => (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              title={open === i ? 'Hide this answer' : 'Show the answer'}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="text-base font-extrabold sm:text-lg">{item.q}</span>
              <span className="display text-2xl text-accent" aria-hidden>{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p className="max-w-3xl pb-5 text-sm leading-relaxed text-neutral-600 sm:text-base">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
