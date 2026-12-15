# Publish BOTH articles — one zip, FINAL v2 with images wired (15 Dec 2026)

**Use THIS v2 zip instead of publish-both-articles-FINAL.zip — do not apply both.**
Existing site photos are now wired in: Best Ninja has photos for all 8 models
(hero + Top 3 + every review, reusing public/images/best-air-fryers-uk/ and
best-air-fryers-usa/ files already on the site — no new image files needed).
Family of 4 keeps its featured image plus DZ901, TurboBlaze, AF181 and Instant
ClearCook photos; DZ401, TwinFry, Dual Blaze, FlexBasket and Chefman still show
clean title placeholders until real photos are added.

Afaq — use THIS zip instead of yesterday's Family of 4 zip. It contains
yesterday's Family of 4 article unchanged, PLUS the Best Ninja article
with its prices brought up to date. One extract publishes both pages.

## What to do — 3 steps

1. Extract this zip into your project root (`C:\Users\alamg\airfryersbuy`).
   The folders already match — let it overwrite.
2. Rebuild and publish the way you normally do.
3. Check both pages load:
   - `/best-air-fryer-for-family-of-4`
   - `/best-ninja-air-fryer` (this one 404s on the live site right now —
     the 6 Dec zip was never put live)

Deadline for Family of 4 is Tuesday 15 Dec.

## Why the Ninja article needed updating first

The 6 Dec Ninja zip still had Black Friday prices. Publishing it as-is
would have put wrong prices live. This version is re-priced 13–14 Dec:

- AF400UK £156.79–£159.99 → **£236.99** (full price now — the article
  now says wait for an offer instead of calling it best value)
- SL400UK £179–£179.99 → **£229** (now £8 *less* than the AF400UK)
- AF141 $78.99 → **$89.99** (13 Dec reads; back on Amazon at that price)
- AF181 $98.99 → **$119.99**
- DZ901 $139.99 → **$199.99** (no longer the cheapest dual-zone —
  the DZ401 at $179.99 is $20 less; the article says so)
- Crispi FN101 $149.95 → **$159.99**
- Crispi Pro $249.90 → **$249.95**
- AF160UK ~£99 unchanged (discontinued, search link)

Every table, buy box, FAQ, verdict and "cheaper / best value" sentence
those prices changed has been rewritten, including the budget tiers.
Old prices remain only as dated history (e.g. "$139.99 on 23 November").

## Files in this zip (8)

- `app/best-air-fryer-for-family-of-4/page.tsx` + `article.css`
- `app/best-ninja-air-fryer/page.tsx` + `article.css`
- `app/sitemap.ts` — lists both new pages
- `lib/site-links.ts` — footer/nav links for both
- `public/images/best-air-fryer-for-family-of-4/best-air-fryer-for-family-of-4-featured.webp`
- `README.md` (this file)

Verified 15 Dec 2026: full build passes 38/38 with both articles and wired
images in place; every wired image path confirmed present in public/images/.
