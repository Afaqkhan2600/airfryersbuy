# README FIRST — AirFryersBuy.com

**Start here. This project has NO `src/` folder.**

## The layout (matches your folder)

```
airfryersbuy/
  app/          ← Next.js App Router pages (home, reviews, guides, sitemap, robots)
  components/   ← Header, ProductCard, ComparisonTable, Faq, ui
  data/         ← data/airfryers.ts — ALL products (UK 7 + USA 6), prices, links
  lib/          ← region.tsx (UK/USA switcher), seo.ts, site.ts
  public/       ← favicon.svg
  next.config.ts
  postcss.config.mjs
  eslint.config.mjs
  tsconfig.json
  package.json
  README.md
  README-FIRST.md  ← this file
```

`app`, `components`, `data` and `lib` are all siblings at the **project root**.
There is no `src/` folder — do not create one. If you copy files in from an
older version that had `src/app`, `src/components`, etc., move them up one
level to the root (`src/app` → `app`, `src/components` → `components`,
`src/data` → `data`, `src/lib` → `lib`) and delete the empty `src/` folder.

## Imports

Imports use the `@/` alias, mapped to the project root in `tsconfig.json`:

```json
"paths": { "@/*": ["./*"] }
```

So `@/data/airfryers`, `@/components/Header` and `@/lib/seo` all resolve to
`data/airfryers.ts`, `components/Header.tsx` and `lib/seo.ts`. You do not
need to change any import when moving files — just keep them at the root.

## Why there is no tailwind.config.ts

This site uses **Tailwind CSS v4**, which keeps its theme in CSS, not in a
config file. All custom colours, fonts and shadows live in the `@theme`
block at the top of `app/globals.css` (`@import "tailwindcss";`). Do not
re-add `tailwind.config.ts` — v4 ignores it.

`postcss.config.mjs` uses the v4 plugin `@tailwindcss/postcss` (not
`tailwindcss` directly). If you see the error *“It looks like you're trying
to use `tailwindcss` directly as a PostCSS plugin”*, it means an old
Tailwind v3 install is still in `node_modules` — delete `node_modules` and
`package-lock.json` is **not** needed, just run `rm -rf node_modules`
then `npm install` to get v4, or delete the whole folder and re-extract
the clean zip.

## Why `next.config.ts` (not `.mjs`)

`next.config.ts` only works on **Next.js 15+** — Next 14 rejects it. This
project is on Next.js 15.5 / React 19 for exactly that reason. Do not
downgrade Next without switching the config back to `next.config.mjs`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — must pass with 28 static pages
npm start        # serve the production build
npm run lint     # eslint (flat config, next/core-web-vitals)
```

Requires Node.js 18.18+.

## Design

**Monolith Ranked** — bold Swiss type, huge uppercase headings, giant
outlined rank numbers 01–07, orange (`#FF4D00`) score bars and
“Check Price on Amazon” buttons, black/white clean grid, lots of white
space. Simple and readable, built to help buyers pick one and buy.

## Before launch

Replace the Amazon search links marked `AFFILIATE_LINK_TO_REPLACE` in
`data/airfryers.ts` with your real Amazon Associates links. Do not invent
`amazon.co.uk/dp/...` product IDs. Full steps are in `README.md`.
