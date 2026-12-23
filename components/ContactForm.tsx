'use client';

import { useState } from 'react';

const TOPICS = [
  'Wrong price or out-of-date information',
  'Mistake in a review',
  'Suggest a model to review',
  'Partnership or press enquiry',
  'Affiliate or advertising enquiry',
  'Something else',
] as const;

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[AirFryersBuy] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:hello@airfryersbuy.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputCls =
    'mt-2 w-full border-2 border-ink bg-white px-4 py-3 text-base outline-none focus:border-accent';

  return (
    <form onSubmit={handleSubmit} className="mt-8 border-2 border-ink bg-white p-6 shadow-hard sm:p-8">
      <h2 className="display text-2xl sm:text-3xl">Send us a message</h2>
      <p className="mt-2 text-neutral-600">
        Fill this in and your email app will open with the message ready to send to{' '}
        <strong className="text-ink">hello@airfryersbuy.com</strong>. We do not store your
        message on this website — it goes straight to our inbox.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block font-bold">
          Your name
          <input
            className={inputCls}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah Jones"
          />
        </label>
        <label className="block font-bold">
          Your email
          <input
            className={inputCls}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="mt-6 block font-bold">
        What is this about?
        <select className={inputCls} value={topic} onChange={(e) => setTopic(e.target.value)}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-6 block font-bold">
        Your message
        <textarea
          className={`${inputCls} min-h-40`}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us the model name, the page you saw it on, and what is wrong or what you would like us to review…"
        />
      </label>
      <button
        type="submit"
        title="Open your email app to send this message to AirFryersBuy"
        className="mt-6 bg-accent px-8 py-4 font-extrabold uppercase tracking-wide text-white hover:bg-ink"
      >
        Open my email to send →
      </button>
      {sent && (
        <p className="mt-4 border-2 border-ink bg-smoke p-4 text-sm leading-relaxed">
          Your email app should have opened. If it did not, copy your message and email it
          directly to <strong>hello@airfryersbuy.com</strong> with the subject “{topic}”. We
          aim to reply within 2 working days.
        </p>
      )}
    </form>
  );
}
