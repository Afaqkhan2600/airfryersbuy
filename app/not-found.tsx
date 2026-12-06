import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-center">
      <p className="display text-8xl text-accent sm:text-9xl">404</p>
      <h1 className="display mt-4 text-3xl sm:text-5xl">This page is not on the menu</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-neutral-600">
        The page you are looking for does not exist or has moved. Head back to the
        ranked lists, or learn how to use the air fryer you already have.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="bg-ink px-6 py-3 font-extrabold uppercase tracking-wide text-white hover:bg-accent"
        >
          Home →
        </Link>
        <Link
          href="/best-air-fryers-uk"
          className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white"
        >
          Best UK →
        </Link>
        <Link
          href="/best-air-fryers-usa"
          className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white"
        >
          Best USA →
        </Link>
        <Link
          href="/how-to-use-an-air-fryer"
          className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white"
        >
          How to use an air fryer →
        </Link>
      </div>
    </div>
  );
}
