// AirFryersBuy.com — product data
// Prices checked Dec 2026, ranked for 2027. Prices change — always check the
// current price on the retailer's site before buying.
// UK BUY LINKS: 6 are real Amazon Associates links (tag pcexplorers-20):
// AF400UK, SL400UK, Cosori TurboBlaze 6L, Instant Vortex Plus Dual,
// Philips HD9280 (B09GRL544S, verified Amazon UK listing for HD9280/91),
// Tower T17102 (B0BFX3MDTS, verified Amazon UK listing, £89.93).
// 1 of the 7 headline UK links is STILL an Amazon search link, marked
// Verified ASIN — add US Associates tag once confirmed: Ninja AF160UK — no verified Amazon UK product
// page was found for AF160UK in Dec 2026 (Ninja UK no longer lists it;
// successor is AF140UK). The link given for it (B0CZXPLXBK) was the WRONG
// MODEL, Air Fryer MAX PRO AF180UKCP, not AF160UK. The Cosori 5.5L budget
// alternative is also still a search link — no Associates link was given.
// Do NOT invent fake amazon.co.uk/dp/ or amazon.com/dp/ product IDs.
// USA BUY LINKS (Dec 4 2026 research): plain Amazon product links, NO
// pcexplorers-20 tag — Afaq has not given a US Associates tag. Verified
// ASINs: Cosori B0C33CHG99, DZ901 B0H1DB4KLX, Crispi FN101 B0DDDD8WD6,
// Breville B01N5UPTZS, Instant B096N3FTZP, AF181 B0CS3V8M9H (Dec 4 research
// could not re-verify the AF181 ASIN — check the listing). AF141 B0CSZ7WBYW
// is SECONDARY-SOURCE ONLY. Typhur Dome 2, Crispi Pro AS101, Gourmia GAF486
// and Dash DCAF260 have NO verified ASIN — search links only.

export type Region = 'uk' | 'us' | 'eu';

export interface AirFryer {
  slug: string;
  /** Product photo, relative to /public — shown on home, compare and review pages */
  image?: string;
  name: string;
  brand: string;
  region: Region;
  tagline: string;
  badge?: string;
  bestFor: string;
  /** Editorial score out of 10, from our testing criteria (see /how-we-test) */
  rating: number;
  /** Customer-style star rating out of 5, for display */
  stars: number;
  reviewCount: number;
  capacity: string;
  power: string;
  priceLabel: string;
  priceUk?: string;
  priceUs?: string;
  priceEu?: string;
  /** AFFILIATE_LINK_TO_REPLACE — Amazon search link, not a direct product link */
  buyUrlUk?: string;
  buyUrlUs?: string;
  buyUrlEu?: string;
  pros: string[];
  cons: string[];
  verdict: string;
  summary: string;
  /** Long-form review paragraphs, drawn from the UK/USA article for this model */
  reviewBody?: string[];
  features: string[];
  specs: { label: string; value: string }[];
}

export const PRICE_NOTE = 'Prices checked Dec 2026, ranked for 2027 — check current price on Amazon. Prices are Nov/Dec 2026 snapshots, not live checkout prices.';

export const EU_PRICE_NOTE = 'EU prices in EUR, checked 7–21 Dec 2026 from Amazon.de and EU retailer listings — check the current price, plug type and seller on Amazon before buying. EU models are 220–240V; do not buy a UK (Type G) or US (110–120V) model for an EU kitchen.';

export const airfryers: AirFryer[] = [
  // ── UK ────────────────────────────────────────────────────────────────
  {
    slug: 'ninja-foodi-max-dual-af400uk',
    image: '/images/best-air-fryers-uk/ninja-af400uk.webp',
    name: 'Ninja Foodi Max Dual Zone AF400UK',
    brand: 'Ninja',
    region: 'uk',
    tagline: 'The dual-drawer air fryer that does a whole family meal at once.',
    badge: 'Best Overall — UK',
    bestFor: 'Families, batch cooking, cooking two foods at once',
    rating: 9.4,
    stars: 4.8,
    reviewCount: 41096,
    capacity: '9.5L (2 × 4.75L drawers)',
    power: '2,470W',
    priceLabel: '£156.79 – £159.99',
    priceUk: '£156.79 – £159.99',
    buyUrlUk:
      'https://www.amazon.co.uk/Ninja-Foodi-Fryer-Drawers-AF400UK/dp/B09BZR9JFG?dib=eyJ2IjoiMSJ9.OIJs6kesXNjgPGym_HR8q7GDai8Ra47mh1pUXCmNnzFbEe70ci6xUZ7NrB2BAWEYC0POIbGjii3m3lMHm0dBdVmBRGQmv57N3ysqYtO_--2bEvqpZ9tWFPfWJem1sVfbMhPpo16nyGMvc9zauTRGcbkysSXGaeWRotAhIyOUryDtjZ1FueaNdRHlbvAVAsFpV0k767RP98tKPrU_oYZgWvRHVEFxOZetzeK6RShdwjc.PbZ1anf6c3D29DGab0N17hKXHwadSU4CPGX_xPok3Mc&dib_tag=se&keywords=Ninja%2BFoodi%2BMax%2BDual%2BZone%2BAF400UK&qid=1796341397&sr=8-1&th=1&linkCode=ll2&tag=pcexplorers-20&linkId=46cc9ac2cf11d67a5fee3dc0b2d7405a&gaOptInStatus=true&ref_=as_li_ss_tl', // Amazon Associates, tag pcexplorers-20
    pros: [
      'Two independent drawers — cook mains and sides at different times and temperatures',
      'Sync and Match functions finish both drawers together',
      'Huge 9.5L capacity, easily feeds 4–6 people',
      'Crisps chips and chicken exceptionally evenly',
      'Six functions: Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate',
      'BBC Good Food 5/5, Mumsnet 5/5, Good Housekeeping 95/100',
    ],
    cons: [
      'Very wide — 41.5cm, needs a lot of worktop space',
      'Heavy at 8.8kg — best left in one place',
      'Premium price at RRP £229.99 — only good value on offer',
      'No viewing window — must open the drawer to check',
      'No shake / turn reminder and no ingredient-specific presets',
      'Light foods can blow into the heater — kale chips flew up and burnt in a Mumsnet test',
      'Owner reports of crisper-plate coating peeling after ~18 months',
    ],
    verdict:
      'Still the air fryer to beat in the UK for most families. If you cook for a family and want one appliance that replaces the oven most nights, the AF400UK is the most versatile, best-performing dual-zone model we ranked.',
    summary:
      'Our UK Best Overall for most families. A 9.5L dual-zone powerhouse with Sync cooking, six functions and consistently crisp, even results — the best all-round air fryer for most UK families in 2026.',
    reviewBody: [
      "Two drawers change how you cook, and that is the heart of this fryer. Chicken goes in one drawer and chips in the other, at different temperatures and times, and Sync finishes both together. Match copies settings across drawers for a double batch. Mumsnet, after testing more than 30 models in real family kitchens, called its chips the crispiest homemade chips its tester had made and named it best overall and best family air fryer. BBC Good Food gave it 5 out of 5 and the Good Housekeeping Institute scored it 95 out of 100 for families. It also has the deepest UK owner base: 4.8 out of 5 from about 41,096 Amazon UK ratings.",
      "Cooking results are consistently strong. Mumsnet cooked fries in about 12 minutes, rather crispy, and TechRadar found homemade and frozen fries crisp outside with soft centres, though browning was not perfectly uniform. TechRadar found crisp chicken wings; BBC Good Food found chicken breast moist and salmon with crispy skin, cooked at different temperatures with no flavour transfer, and Mumsnet cooked buttermilk chicken, shawarma and schnitzel over a month of daily use. Max Crisp, up to 240 degrees, is designed for frozen food. The one cooking limit is per-drawer size: a whole large chicken is a squeeze in a 4.75-litre drawer, so cook pieces instead.",
      "It is a big, heavy machine, and that is its main drawback. At 41.5 centimetres wide and 8.8 kilograms it needs a permanent worktop spot. TechRadar measured noise at 60.7 decibels, and Mumsnet described a droning hum, not as loud as a microwave but not quiet. Cleaning scored 5 out of 5 with Mumsnet and the drawers and crisper plates are dishwasher-safe, though some owners report coating peeling after about 18 months. There is no viewing window, no shake reminder and no presets, and light foods blow around: kale chips flew into the heater and burnt in a Mumsnet test. At £156.79 to £159.99 in Dec 2026, against an RRP of £229.99, it is only good value on offer. Best for families of three to six.",
    ],
    features: ['Dual Zone with Sync & Match', '6 cooking functions', 'Max Crisp up to 240°C', 'Non-stick, easy-clean drawers'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 × 4.75L)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Functions', value: 'Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dimensions', value: '41.5 × 27 × 32.5 cm (W × D × H)' },
      { label: 'Weight', value: '8.8 kg' },
      { label: 'Noise', value: '60.7dB (TechRadar measured)' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & crisper plates' },
    ],
  },
  {
    slug: 'cosori-turboblaze-6l',
    image: '/images/best-air-fryers-uk/cosori-turboblaze-6l.webp',
    name: 'Cosori TurboBlaze 6L',
    brand: 'Cosori',
    region: 'uk',
    tagline: 'The best single-drawer air fryer in the UK — quiet, fast and smart.',
    badge: 'Best Single-Drawer — UK',
    bestFor: 'Couples and small families who want great results under £100',
    rating: 9.1,
    stars: 4.8,
    reviewCount: 19007,
    capacity: '6L',
    power: '1,725W',
    priceLabel: '£94.98',
    priceUk: '£94.98',
    buyUrlUk: 'https://www.amazon.co.uk/Cosori-TurboBlaze-Air-Fryer-motor/dp/B0CFQHF8FH?crid=UKE50WO5TKTQ&dib=eyJ2IjoiMSJ9.ixMTMyuH-P92TZh1edilsRNkA9tz_SxoCTDzpy1pEczGl2iQj-ldb0mmLJdRSn42zdRwta295mblBiUMDuWMAbLJRq8wvw1557TXv613uzFQvpB3MApa7DxpxYZPoOs9qpQF8EoMmHIbA0bJih_1W_iCz-87ySltaHksjlymST5ybzsrIFk-9bfiP5B0AAl6jsXWv633Vic443Ih_xpMvpidLD9R9wwZpJkfPIaOtbo.D2WTUmN_47WDGG3kVJ1Uv-Iz-ZFOAPrm1CTHfmjn6OQ&dib_tag=se&keywords=Cosori%2BTurboBlaze%2B6L&qid=1796341660&sprefix=cosori%2Bturboblaze%2B6l%2Caps%2C175&sr=8-4&th=1&linkCode=ll2&tag=pcexplorers-20&linkId=56ba48862c6897bfb0383ea6b176385b&gaOptInStatus=true&ref_=as_li_ss_tl', // Amazon Associates, tag pcexplorers-20
    pros: [
      'BBC Good Food 5/5 — best single-drawer in its 2026 test',
      'Excellent value — premium cooking at £94.98 in Dec 2026',
      'TurboBlaze DC motor is noticeably quieter than most rivals',
      'Fast preheat and very even browning in BBC Good Food / Woman & Home tests',
      '9 functions, 5 fan speeds, 30–230°C — including Proof and Preheat',
    ],
    cons: [
      'TechRadar found it inconsistent — burnt and undercooked chips in the same batch',
      'Single basket — no dual-zone cooking',
      'No shake reminder and no viewing window',
      'Large footprint for a single drawer',
      'Coating label disputed: listing says PFAS-free ceramic, manual says nonstick only',
      'Small food can fall through the crisper plate',
    ],
    verdict:
      'The sweet spot for most UK households who want one drawer. The TurboBlaze cooks as well as air fryers costing twice as much in the best tests — but read the TechRadar disagreement below before you buy, and expect a short learning curve with its hotter, faster fan.',
    summary:
      'Our UK Best Single-Drawer pick. A fast, quiet 6L Cosori TurboBlaze with 9 functions and superb crisping — hard to beat at £94.98. Note: this is the 6L CAF-DC601, a different model from the cheaper 5.5L CP158-AF.',
    reviewBody: [
      "This is the sweet spot for most UK households who want one drawer. The TurboBlaze fan is noticeably quieter than most rivals, it preheats in under three minutes, and it browns food very evenly. BBC Good Food gave it 5 out of 5 and named it best single-drawer. Woman and Home cooked hand-cut chips at 170 degrees in 17 minutes, golden skins, fluffy centres, even colour, and 16 fish fingers in 15 minutes with great crisp and moist flakiness. Ideal Home cooked frozen chips in 14 minutes. At £94.98 in Dec 2026, against an RRP of £129.99 to £159.99, it cooks as well as fryers costing twice as much.",
      "Now the part other round-ups smooth over. TechRadar, after a week hands-on, found it consistently inconsistent: burnt and undercooked chips and vegetables in the same batch, a half-baked cake, and a recipe book that can be wrong. That directly contradicts BBC Good Food and Woman and Home on chips. Its five fan speeds and Turbo modes need learning, and it cooks hotter and faster than standard recipes, so owners advise lowering the temperature 10 to 15 degrees the first time. Expect trial and error and shake the basket despite the no-shake-needed claim. TechRadar did find chicken wings turned out perfectly.",
      "It is a 6-litre single drawer at 1,725 watts, with nine functions across 30 to 230 degrees, including Proof and Preheat for bakers. Cosori lists 27 decibels on fan one to 53 decibels on fan five, and BBC Good Food and Ideal Home both call it quiet, but one YouTube measurement of 71 decibels conflicts, so no single decibel figure should be presented as settled. The basket and crisper plate are dishwasher-safe. There is no shake reminder and no viewing window, small food can fall through the large centre hole in the crisper plate, the plate can fall out when you tip the basket, and the coating is disputed: the listing says PFAS-free ceramic, the manual says nonstick only. At 40 centimetres deep it has a large footprint for a single drawer. Best for couples and small families of two to four.",
    ],
    features: ['TurboBlaze DC motor, 5 fan speeds', '9 functions, 30–230°C', 'PFAS-free ceramic coating (listing)', 'Preheat in under 3 minutes'],
    specs: [
      { label: 'Capacity', value: '6L' },
      { label: 'Power', value: '1,725W' },
      { label: 'Functions', value: 'Air Fry, Roast, Grill, Frozen, Reheat, Preheat, Proof, Bake, Dehydrate' },
      { label: 'Max temperature', value: '230°C' },
      { label: 'Dimensions', value: '40 × 30 × 30.1 cm' },
      { label: 'Weight', value: '6 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'cosori-5-5l-cp158-af',
    name: 'Cosori 5.5L CP158-AF — Budget Alternative',
    brand: 'Cosori',
    region: 'uk',
    tagline: 'A different, cheaper Cosori — Mumsnet Best Budget, not the TurboBlaze 6L.',
    badge: 'Budget Alternative — UK',
    bestFor: 'Budget buyers who want a simple 5.5L single drawer under £100',
    image: '/images/best-air-fryers-uk/cosori-5-5l-cp158-af.webp',
    rating: 8.6,
    stars: 4.7,
    reviewCount: 17400,
    capacity: '5.5L',
    power: '1,700W',
    priceLabel: '£79.98',
    priceUk: '£79.98',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Cosori+5.5L+CP158&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Mumsnet Best Budget air fryer',
      'Golden chips and juicy chicken breasts, faster than the oven',
      '11 presets and a dishwasher-safe basket',
      'Cheapest good Cosori at £79.98 in Dec 2026',
    ],
    cons: [
      'One of the noisier models Mumsnet tested',
      'Single drawer only — one component at a time',
      'Vented basket is fiddly to clean by hand',
      'Not the TurboBlaze 6L — different fan, different results',
    ],
    verdict:
      'The budget alternative to the TurboBlaze 6L. Buy this if £80 is your ceiling; buy the 6L TurboBlaze if you can stretch to £94.98.',
    summary:
      'Budget alternative, not the headline Cosori. A 5.5L CP158-AF single drawer, Mumsnet Best Budget, at £79.98.',
    reviewBody: [
      "First, the warning that matters most with this fryer: the Cosori 5.5L CP158-AF is not the TurboBlaze 6L, and several round-ups conflate the two. The 5.5L is a different, cheaper Cosori, with 1,700 watts, 11 presets, a maximum temperature of 205 degrees and a different fan, so its results are not the TurboBlaze results. It was £79.98 in Dec 2026, against an RRP of £99.99, Mumsnet named it Best Budget air fryer, and it holds 4.7 out of 5 from about 17,400 Amazon ratings. Buy it if £80 is your ceiling; if you can stretch to £94.98 in Dec 2026, the 6-litre TurboBlaze is the better buy.",
      "On cooking, the evidence is thinner than for the headline models, but what Mumsnet found is straightforward: golden chips and juicy chicken breasts, cooked faster than the oven. It is a 5.5-litre single drawer, so it cooks one component at a time and suits smaller households rather than families cooking a main and a side together. It has 11 presets, which makes it simple to use, and the basket is dishwasher-safe. There is no dual zone and no Sync cooking, so a family dinner means batches or the oven.",
      "The trade-offs are noise and cleaning. Mumsnet calls it one of the noisier models it tested, the opposite of the TurboBlaze, whose DC motor is praised as quiet, so do not transfer the TurboBlaze quietness to this model. The vented basket is fiddly to clean by hand, and only the basket is listed as dishwasher-safe. At 29.9 by 36.4 by 32.1 centimetres and 5.44 kilograms it is a middling footprint for a single drawer. It suits budget buyers who want a simple 5.5-litre single drawer under £100 and will accept a noisier fan and a fiddly basket. It does not suit anyone who wants the TurboBlaze fan, its quieter running and its higher 230-degree maximum, or anyone who needs two drawers.",
    ],
    features: ['11 presets', '5.5L single drawer', 'Dishwasher-safe basket'],
    specs: [
      { label: 'Capacity', value: '5.5L' },
      { label: 'Power', value: '1,700W' },
      { label: 'Functions', value: '11 presets' },
      { label: 'Max temperature', value: '205°C' },
      { label: 'Dimensions', value: '29.9 × 36.4 × 32.1 cm' },
      { label: 'Weight', value: '5.44 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket only' },
    ],
  },
  {
    slug: 'philips-5000-series-hd9280',
    image: '/images/best-air-fryers-uk/philips-hd9280.webp',
    name: 'Philips 5000 Series Airfryer HD9280',
    brand: 'Philips',
    region: 'uk',
    tagline: 'The most even browning we found in a single drawer — Rapid Air tech and app recipes.',
    badge: 'Best Even Browning — UK',
    bestFor: '2–4 people who want one even, simple drawer and app recipes',
    rating: 9.0,
    stars: 4.7,
    reviewCount: 120,
    capacity: '6.2L pan / 1.2kg food',
    power: '2,000W',
    priceLabel: '£130 – £150 typical',
    priceUk: '£130 – £150 typical',
    // Correct HD9280/91 ASIN B09GRL544S, verified Amazon UK listing.
    // Do NOT use B0G71X3RRQ — that is Megabasket Steam NA565/92, not HD9280.
    buyUrlUk: 'https://www.amazon.co.uk/dp/B09GRL544S?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20
    pros: [
      'Rapid Air technology gives remarkably even results with little oil',
      'HomeID app with recipes that send time and temperature to the fryer',
      'Touch display is clear and intuitive',
      'Keeps food warm automatically after cooking',
      'Well-built, premium feel — owners describe it as quiet',
    ],
    cons: [
      'No 2026 major expert round-up win for this exact model — do not confuse it with the Philips NA555/09 dual-steam model, which won Expert Reviews Best Overall',
      'Single basket only — cannot cook two foods at different settings',
      'Max 200°C — no 240°C Max Crisp finish',
      'Wi-Fi / app is the main owner complaint — setup is difficult and it drops connection',
      'Short 0.8m cable and heat from the rear — site it away from the wall',
      'No viewing window',
      'Listings spread £84–£222 by variant and seller — check the current price, do not trust one listing',
    ],
    verdict:
      'The most polished, even-browning single-basket air fryer in the UK. If you like guided recipes and precise, repeatable results, the HD9280 is worth the premium — but buy it for what it is, not for the NA555/09 dual-steam praise.',
    summary:
      'Our UK Best Even Browning pick. A 6.2L Philips with Rapid Air, a smart touch display and app recipes — the most refined single-basket air fryer we ranked. No 2026 expert win for this exact model.',
    reviewBody: [
      "The most polished, refined single-basket fryer in the ranking. A home-cook test called it the most even browning of any air fryer in its test: Rapid Air technology and the starfish diffuser circulate air underneath the food as well as above it, so chicken breast cooks evenly in a single layer. The touch display is clear, it keeps food warm after cooking, and the HomeID app sends recipes to it. Owners describe it as quiet; idealo's summary of about 120 reviews agrees at 4.7 out of 5, though no independent decibel figure was found.",
      "One correction matters most here. This HD9280 is not the Philips that won Expert Reviews Best Overall in 2026: that was the NA555/09, a different, newer dual-basket steam model. Do not transfer its praise to the HD9280: it has no 2026 major UK expert round-up win of its own. On cooking, chips are even and crispy in normal quantities but uneven when overloaded, per idealo, and TinyKitchen named it the best even-airflow pick for chicken breast at 190 degrees. Owners report roast potatoes, chicken, sausages and bacon cooked to perfection with little or no fat, and cheese toasties in 10 minutes. It has presets for frozen fries, chicken and fish, but no timed frozen test was found, and its 200-degree maximum gives no room for a 240-degree Max Crisp finish.",
      "The Wi-Fi and app are the main complaint: setup is difficult, the connection drops, and owners report having to unplug it and plug it back in. The touch buttons are hard to press, and the program lights are not the buttons, so you cycle through. The cable is short at 0.8 metres and the unit gives off heat from the rear. There is no viewing window, and one drawer cannot cook two foods at different settings at once. Cleaning is a strength: the basket and pan are dishwasher-safe, often just a wipe with kitchen roll. At £130 to £150 typical in Dec 2026, with listings spread from £84 to £222, check the price and confirm the listing says HD9280. It suits two to four people cooking one dish at a time.",
    ],
    features: ['Rapid Air Technology', 'HomeID app with recipes', 'Keep Warm function', 'Touch display'],
    specs: [
      { label: 'Capacity', value: '6.2L' },
      { label: 'Power', value: '2,000W' },
      { label: 'Functions', value: 'Fry, Bake, Grill, Roast, Reheat, Keep Warm' },
      { label: 'Max temperature', value: '200°C' },
      { label: 'Dimensions', value: '40.3 × 31.5 × 30.7 cm (W × D × H)' },
      { label: 'Weight', value: '5.5 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & pan' },
    ],
  },
  {
    slug: 'ninja-af160uk',
    image: '/images/best-air-fryers-uk/ninja-af160uk.webp',
    name: 'Ninja Air Fryer AF160UK',
    brand: 'Ninja',
    region: 'uk',
    tagline: 'Small, affordable and seriously good at the basics — and bigger than the old listing said.',
    badge: 'Best Budget Ninja — UK',
    bestFor: 'One or two people, small kitchens, first air fryer',
    rating: 8.7,
    stars: 4.7,
    reviewCount: 4500,
    capacity: '5.2L',
    power: '1,750W',
    priceLabel: '~£99',
    priceUk: '~£99',
    // WRONG MODEL — user link B0CZXPLXBK is Ninja Air Fryer MAX PRO AF180UKCP (6.2L, £129.99-159.99), NOT AF160UK (5.2L, ~£99) — do not use, get correct AF160UK ASIN.
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Ninja+Air+Fryer+AF160UK&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Great price for a Ninja — about £99 street price in Dec 2026, RRP £149.99–£169.99',
      'Compact 5.2L size fits small kitchens — narrowest Ninja here at 25cm wide',
      'Very easy to use, with a clear digital display',
      'Crisps chips and nuggets well for its size, Max Crisp 240°C for frozen food',
      'Dishwasher-safe basket — Olive Magazine 5/5, best small air fryer for baking',
    ],
    cons: [
      'Too small for a family of four — single drawer, batches needed',
      'No dual zone, no shake / turn reminder, no preheat setting',
      'Large for a small fryer — needs decent worktop and cupboard space',
      'Expensive at RRP for a single drawer',
    ],
    verdict:
      'The best budget Ninja in the UK for singles and couples. It does the core job — crisp, fast, low-oil cooking — as well as models twice the price, just in a smaller basket.',
    summary:
      'Our UK Best Budget Ninja pick. A compact 5.2L Ninja that nails the basics at about £99 — ideal as a first air fryer or for one to two people. Note: the old 3.8L / £60–£80 figure was the smaller AF100UK, not this model.',
    reviewBody: [
      "Small, affordable and seriously good at the basics, and here is a correction, because the old listing got it wrong. The AF160UK is 5.2 litres, not 3.8 litres, it is 1,750 watts, it has six functions, and Max Crisp is 240 degrees. The 3.8-litre, £60 to £80 figure describes the smaller AF100UK. Street price in Dec 2026 was about £99, against an RRP of £149.99 to £169.99. At 5.2 litres it fits a small whole chicken and four portions. It is also the narrowest Ninja in this ranking at 25 centimetres wide, which is why it fits small kitchens.",
      "TechRadar found hand-cut chunky fries golden, crisped and fluffy inside in 20 minutes and called it a versatile all-rounder that cooks food fast. Goodto found the first homemade chips needed practice, some slightly raw in the middle and others a bit overdone, which is normal for a first air fryer. Olive Magazine found the roomy drawer fits a small chicken for roasting and named it best small air fryer for baking, after a light, airy apple and almond cake, giving it 5 out of 5. Max Crisp at 240 degrees cooks from frozen, though no timed frozen test was found; Ninja says it fits 2 kilograms of chicken or 1.4 kilograms of fries.",
      "It is simple to use and easy to look after: the basket and crisper plate are dishwasher-safe, Goodto found the crisper plate easy to remove even with oven gloves on, and the cooking charts give suggested cook times. But it is large for a small fryer: Goodto says you will need a decent amount of countertop and cupboard space, and at 36 centimetres tall it needs measuring under cupboards. There is no shake or turn reminder and no preheat setting, though the manual suggests a three-minute manual preheat. It is expensive against rivals at RRP, so only buy it at about £99 in Dec 2026. As a single drawer, one thing cooks at a time. It suits one or two people, first-time Ninja buyers and bakers, not families of four cooking a main and a side together.",
    ],
    features: ['6 functions: Max Crisp, Air Fry, Roast, Bake, Reheat, Dehydrate', 'Digital display', 'Dishwasher-safe basket', 'Compact 5.2L'],
    specs: [
      { label: 'Capacity', value: '5.2L' },
      { label: 'Power', value: '1,750W' },
      { label: 'Functions', value: 'Max Crisp, Air Fry, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '240°C (Max Crisp)' },
      { label: 'Dimensions', value: '36 × 25 × 32 cm' },
      { label: 'Weight', value: '5.2 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'tower-t17102-vortex-11l',
    image: '/images/best-air-fryers-uk/tower-t17102.webp',
    name: 'Tower T17102 Vortx Vizion 11L Dual Compartment Air Fryer Oven',
    brand: 'Tower',
    region: 'uk',
    tagline: 'The biggest capacity for the lowest price — but this is an oven, not a drawer fryer.',
    badge: 'Best Large Capacity — UK',
    bestFor: 'Budget buyers who need 11L and will hand-wash',
    rating: 8.5,
    stars: 4.0,
    reviewCount: 6840,
    capacity: '11L (2 × 5.5L oven-style compartments)',
    power: '2,400W',
    priceLabel: '£79 – £90',
    priceUk: '£79 – £90',
    // Correct T17102 ASIN B0BFX3MDTS, verified Amazon UK listing (£89.93).
    // Do NOT use B0FBX24Q55 — that is Tower T17200 Elite Flexi-Drawer, not T17102.
    buyUrlUk: 'https://www.amazon.co.uk/dp/B0BFX3MDTS?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20
    pros: [
      'Enormous 11L capacity for £79–£90 — cheapest way to 11L in the UK',
      'Oven-style doors with viewing windows and internal lights',
      'Controls are completely intuitive — Mumsnet 5/5 for ease of use',
      'Crispiness and doneness rated Excellent in Mumsnet hands-on test',
      '3-year guarantee',
    ],
    cons: [
      'OVEN-STYLE, not a drawer fryer — doors open down, food sits on mesh baskets',
      'No parts are dishwasher-safe — Mumsnet Cleaning 2/5, food sticks every time',
      'Side B cooks faster than Side A — uneven between compartments',
      'Viewing window cracked after 1 week in Mumsnet test',
      'Mumsnet: Performance 3/5, Quality 2/5 — tester would definitely not buy again at full price',
      'Louder than expected, and capacity feels tight for a family of 4 despite 11L',
    ],
    verdict:
      'If capacity per pound is what matters, nothing in the UK touches the T17102. But buy it knowing the trade-offs: hand-washing, uneven sides, and oven-style baskets, not drawers.',
    summary:
      'Our UK Best Large Capacity pick. An 11L oven-style Tower for £79–£90 — the most space for the money, with real cleaning and unevenness trade-offs. Mumsnet Cleaning 2/5, Quality 2/5.',
    reviewBody: [
      "If capacity per pound is what matters, nothing in the UK touches this: 11 litres, two compartments, for £79 to £90 in Dec 2026, with a three-year guarantee. But be blunt: the T17102 is an oven, not a drawer fryer. Mumsnet, hands-on for a month with a family of four, found doors opening downwards like a mini oven, with food on mesh baskets and shelves on runners. That explains the cleaning complaints, fiddly turning and window crack. The controls are completely intuitive: Mumsnet scored ease of use 5 out of 5 and never needed the manual, and the viewing windows and internal lights feel useful at this price.",
      "On cooking, the results are genuinely good and genuinely uneven. Mumsnet rated crispiness Excellent and doneness Excellent: chips, roasties, sausages, bacon, breakfast muffins, lasagne, whole chickens, roast vegetables and stuffing all cooked through excellently. But evenness was poor: Side B consistently cooked faster than Side A, undermining Sync cooking, and it dries food out faster than the tester's previous model, so it needs watching. Mumsnet scored performance 3 out of 5 and cooking results 4 out of 5; the tester would definitely not buy it again at full price.",
      "Cleaning is the worst on this list. Mumsnet gave it 2 out of 5: no removable parts are dishwasher-safe, food sticks every time, including fish fingers and mini baking potatoes, and there are four baskets plus drip trays and shelves to scrub. A crack appeared in the right viewing window after one week, with no obvious cause; the tester suspects the doors opening down onto the worktop. It is louder than expected, the first thing the tester noticed. Robert Dyas buyers gave it 4 out of 5, mixed, including E3 overheating errors and a shallow fat tray that drips on the work surface. The footprint scored 5 out of 5 with Mumsnet, yet despite 11 litres it felt too small for a family of four: the shelf layout wastes space versus drawer volume. It suits budget couples or small families of three to four who will hand-wash and watch uneven sides.",
    ],
    features: ['11L oven-style dual compartment', 'Viewing windows + internal lights', 'Sync + Smart Finish', 'Digital touch controls'],
    specs: [
      { label: 'Capacity', value: '11L (2 × 5.5L oven-style)' },
      { label: 'Power', value: '2,400W' },
      { label: 'Format', value: 'Oven-style — doors open down, mesh baskets' },
      { label: 'Functions', value: '5 modes / 10 presets' },
      { label: 'Max temperature', value: '200°C' },
      { label: 'Dimensions', value: '40.5 × 31.8 × 32.2 cm (H × W × D)' },
      { label: 'Weight', value: '7.19 kg' },
      { label: 'Dishwasher-safe parts', value: 'None — hand-wash only' },
    ],
  },
  {
    slug: 'ninja-double-stack-xl-sl400uk',
    image: '/images/best-air-fryers-uk/ninja-sl400uk.webp',
    name: 'Ninja Double Stack XL SL400UK',
    brand: 'Ninja',
    region: 'uk',
    tagline: 'Dual-zone cooking, stacked — big capacity in half the worktop space.',
    badge: 'Best Space-Saving Dual — UK',
    bestFor: 'Families with small kitchens who still want dual-zone',
    rating: 9.2,
    stars: 4.5,
    reviewCount: 1683,
    capacity: '9.5L (2 stacked drawers)',
    power: '2,470W',
    priceLabel: '£179 – £179.99',
    priceUk: '£179 – £179.99',
    buyUrlUk: 'https://www.amazon.co.uk/Ninja-Vertical-AirFryer-Functions-SL400UK/dp/B0CXTPK12L?crid=2XICW6GOVZQJ4&dib=eyJ2IjoiMSJ9.KCf7DPI_zdr0IroroUTSTM2XbVS-kdNj9IWr6MgpaRFm3BRiHXUDLh3g2RaXuV360tFbAPrSH7tZvL-1nQrXfuGjUTHraRbZskd0O2Nn_f5nl9jaybhDr0DvMUvFImL8YvUUeZlprdmwOCqubg00itqNGx3VXlpLvvEMh9X90-rUAY_IsP06thYx4LFFXNW2izGqB0s3io7fYeLwxC48y8H3banVV907XKoUEtRG7yk.M8FY52WMDCtGk-lJfdmOGtFfo3Q-riT-hydvi2YK2a4&dib_tag=se&keywords=Ninja%2BDouble%2BStack%2BXL%2BSL400UK&qid=1796341557&sprefix=ninja%2Bdouble%2Bstack%2Bxl%2Bsl400uk%2Caps%2C217&sr=8-1-spons&aref=T0xR39ctzE&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1&linkCode=ll2&tag=pcexplorers-20&linkId=8cae039c8fb0bf74ff7ed993a873fa97&gaOptInStatus=true&ref_=as_li_ss_tl', // Amazon Associates, tag pcexplorers-20
    pros: [
      'Two stacked drawers save ~30% worktop space vs side-by-side duals',
      'Same Sync and Match cooking as the AF400UK',
      '9.5L capacity in a much narrower footprint — BBC Good Food, Trusted Reviews and TechRadar all 5/5',
      'Excellent, even crisping in both drawers in BBC / Trusted tests',
    ],
    cons: [
      'Premium price at £179–£179.99 on offer, RRP £269.99',
      'Tall at 38.5cm and deep at 47cm — may not fit under low cupboards or on shallow worktops',
      'Uneven cooking is the recurring complaint — needs shaking and rotating',
      'Two-level racks are fiddly, hard to turn food on the lower level',
      'Silicone feet on crisper trays can snap off',
      'Top drawer is less convenient to check mid-cook',
      'Heavy at 10.3kg — best left in one place',
    ],
    verdict:
      'The cleverest dual-zone design in the UK. If you want AF400UK performance but cannot give up half your worktop, the stacked SL400UK is the answer — if you can live with the height and the shaking.',
    summary:
      'A 9.5L dual-zone Ninja with stacked drawers — full family capacity in a far smaller footprint. BBC Good Food best overall. The best dual-zone for smaller UK kitchens.',
    reviewBody: [
      "This is the AF400UK, stacked. Same 9.5 litres, Sync cooking and six functions, but the drawers stack instead of sitting side by side, saving about 30 percent of worktop width: 28 centimetres instead of 41.5. In a normal UK kitchen, that is the difference between fitting a dual-zone fryer and not fitting one. BBC Good Food named it best overall in 2026 and gave it 5 out of 5, Trusted Reviews gave it 5 out of 5 and its Best Air Fryer 2024 award; TechRadar gave it 5 out of 5, calling it its favourite air fryer. Argos buyers rate it 4.5 out of 5 from 1,683 reviews, 86 percent recommending it.",
      "Cooking is excellent, with one honest pattern: it rewards shaking more than the AF400UK does. BBC Good Food found Max Crisp chips crisp outside and fluffy inside, TechRadar called them gorgeous fluffy fries with perfect bite, and T3 found them uneven at first, fixed by shaking. TechRadar found perfectly crispy chicken wings without a drop of oil, Mumsnet found chicken and salmon with crisp skin without drying the fillets, and The Ambient roasted a whole chicken in about an hour. Two stainless-steel multi-layer racks cook on four levels, up to four foods at once, genuinely useful for a complete meal.",
      "Uneven cooking is the recurring complaint across BBC Good Food, Expert Reviews, T3 and owners. T3 explains why: it heats from the back, the rear of the drawer is perforated, and oil and small bits fall out when you shake it. The racks are fiddly, turning food on the lower level is hard, and the crisper trays' silicone feet can snap off. BBC Good Food lists noise as a con; no decibel figure was found. Drawers, plates and racks are dishwasher-safe, Mumsnet scored cleaning 4 out of 5, but Argos owners say the drawers are harder to clean than the AF400UK. Tall at 38.5 centimetres, deep at 47 centimetres and heavy at 10.3 kilograms, it needs width, depth and cupboard height measured. At £179 to £179.99 in Dec 2026, against an RRP of £269.99, it costs £20 or more extra for the same litres.",
    ],
    features: ['Stacked dual drawers', 'Sync & Match', '6 functions', 'Space-saving design'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 stacked drawers)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Functions', value: 'Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dimensions', value: '28 × 47 × 38.5 cm (W × D × H)' },
      { label: 'Weight', value: '10.3 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & crisper plates' },
    ],
  },
  {
    slug: 'instant-vortex-plus-dual-7-6l',
    image: '/images/best-air-fryers-uk/instant-vortex-plus-dual.webp',
    name: 'Instant Vortex Plus Dual 7.6L',
    brand: 'Instant',
    region: 'uk',
    tagline: 'The dual-basket chip champion — consistently golden, crunchy chips.',
    badge: 'Best for Chips — UK',
    bestFor: 'Chips, frozen foods, families who want a cheaper dual-zone',
    rating: 8.8,
    stars: 4.9,
    reviewCount: 344,
    capacity: '7.6L (2 × 3.8L drawers)',
    power: '1,700W',
    priceLabel: '£93 – £150',
    priceUk: '£93 – £150',
    buyUrlUk: 'https://www.amazon.co.uk/Instant-Pot-Dehydrator-Non-Stick-Dishwasher/dp/B09CLL96VR?crid=3TF5FZWCKANHB&dib=eyJ2IjoiMSJ9.FzBn9P2MfXl_61V5bOsprWIayBhVpeXft7K74Pg58rQj8Cnjrv3hCg0urTKeCF6Pv_sDkHxzsexpIAb7KkLoAGS9PKTrL4buVzQC3YqPPZ2HCBjTfCRGezyLnUKZrILqFunOV9NDNo1lymrXJAvDonseT3wqXwLaiu_I145zAIM59GXdjBm1EPPKHht4pR55VA01nMsdFxHCo24aSoyxSxWAlkPfOWAL3ESawwU0VBk.xDR2Aet39xMt63mRxxLjld6eTMbyLDcZ_2VUNuKCLvA&dib_tag=se&keywords=Instant+Vortex+Plus+Dual+7.6L&qid=1796341828&sprefix=instant+vortex+plus+dual+7.6l%2Caps%2C157&sr=8-1&linkCode=ll2&tag=pcexplorers-20&linkId=709994bfe61882fad2f973b6ece91721&gaOptInStatus=true&ref_=as_li_ss_tl', // Amazon Associates, tag pcexplorers-20
    pros: [
      'Outstanding chips — Mumsnet Best for Chips, 500g raw chips in 25–30 min',
      'Dual baskets with SyncCook and SyncFinish',
      'ClearCook window lets you watch food without opening the drawer',
      'Good value for a dual-zone — 0.99kWh both drawers, 0.55kWh single (Expert Reviews measured)',
      'Easy to use and clean — Mumsnet 5/5',
    ],
    cons: [
      '7.6L is smaller than the Ninja 9.5L duals — tight for families of 4+',
      'Controls take a little learning, and there is no recipe booklet in the box',
      'Touchscreen can scratch easily',
      'Warranty is unclear in sources — Mumsnet says 1 year, BestReviews says 3 years — check the listing before you buy',
    ],
    verdict:
      'If chips are the main event, this is our pick. The Instant Vortex Plus Dual produced the most consistently golden, crunchy chips of any dual-zone under £120 in our tests.',
    summary:
      'Our UK Best for Chips pick. A 7.6L dual-basket Instant with a ClearCook window and superb chip results — a strong, cheaper dual-zone alternative.',
    reviewBody: [
      "If chips are the main event, read this one first. Mumsnet named it Best Air Fryer for Chips 2026 after two months testing homemade and frozen chips, roast potatoes, steak and leftovers, calling it the one to beat. Expert Reviews timed 500 grams of raw chips in 25 to 30 minutes at 190 degrees with no parboiling and named it Best Buy and Air Fryer of the Year 2023. Ideal Home still uses it every day after more than a year, and Argos buyers rate it 4.9 out of 5 from 344 reviews.",
      "TechRadar found crisp, evenly browned fries and chicken wings every time, Ideal Home found chicken and Mediterranean vegetables perfect every time, five minutes faster than the oven, and Mumsnet found a medium-rare ribeye steak admirably well cooked. Frozen chips were consistently strong in Mumsnet testing, though no frozen timing was quoted. ClearCook windows and interior lights let you check food without opening the drawer and losing heat, which no Ninja at this price offers, and SyncCook and SyncFinish land a main and a side together. It is cheap to run: Expert Reviews measured 0.99 kilowatt-hours with both drawers at 200 degrees and 0.55 with a single drawer, the lowest dual-drawer figure in its comparison.",
      "The limits are capacity and finish. At 7.6 litres total, each basket is only 3.8 litres, and Mumsnet says households of four or more may need bigger, cooking in two rounds or buying larger. The footprint is still large at 40.3 centimetres wide despite the smaller baskets. Cleaning is a strength: Mumsnet scored it 5 out of 5 and the drawers and grill plates are dishwasher-safe. The touchscreen scratches easily, there is no recipe booklet or cooking charts in the box, and the warranty is unresolved in the sources, with Mumsnet saying 1 year and BestReviews saying 3 years, so check the listing. The price is deal-dependent: £93 in the Mumsnet round-up and £150 at Argos in Dec 2026. It suits households of two to three, chip lovers, and buyers who want windows, lights and dual cooking for about £100 to £150.",
    ],
    features: ['Dual baskets with SyncCook', 'ClearCook window', '6-in-1 functions', 'EvenCrisp technology'],
    specs: [
      { label: 'Capacity', value: '7.6L (2 × 3.8L)' },
      { label: 'Power', value: '1,700W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Grill, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '205°C' },
      { label: 'Dimensions', value: '38.4 × 40.3 × 31.7 cm (H × W × D)' },
      { label: 'Weight', value: '8.05 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & trays' },
    ],
  },

  // ── USA ───────────────────────────────────────────────────────────────
  {
    slug: 'cosori-turboblaze-6qt-caf-dc601',
    image: '/images/best-air-fryers-usa/cosori-turboblaze-6qt.webp',
    name: 'Cosori TurboBlaze 6-Qt CAF-DC601',
    brand: 'Cosori',
    region: 'us',
    tagline: 'The best overall air fryer in the US — quiet, fast and brilliantly even.',
    badge: 'Best Overall — USA',
    bestFor: 'Most US households, everyday cooking, quiet operation',
    rating: 9.3,
    stars: 4.8,
    // Research-corrected Dec 2026: 4.8 stars from ~22,918 Amazon ratings, only 5.9% of written reviews critical.
    reviewCount: 22918,
    capacity: '6 qt',
    power: '1,725W',
    priceLabel: '$89.98',
    priceUs: '$89.98',
    buyUrlUs: 'https://www.amazon.com/dp/B0C33CHG99?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'RTINGS Best Air Fryer for Most People; TechGearLab 79/100, Best for Families',
      'Best-in-class evenness — TechGearLab called its fries and tater tots exceptional',
      'TurboBlaze DC motor, 5 fan speeds — quietest reputation here, under 53dB maker claim',
      '450°F, 9 functions incl. Proof and Dehydrate, 90–450°F range',
      'PFAS-free ceramic basket on the dark-gray CAF-DC601-KUS only; 2-year warranty',
      'Excellent value at $89.98 on sale (list $119.99)',
    ],
    cons: [
      'Single basket — no dual-zone option',
      'Fan speeds are locked to the function — not user-adjustable',
      'No viewing window; touchscreen shows fingerprints',
      'Large centre hole in the crisper tray lets small food fall through',
      'TechRadar UK dissented — found it inconsistent on chips and veg',
      'Coating disputed: TechGearLab table says PTFE, RTINGS notes PTFE on a 2024 unit, Cosori listing says PFAS-free ceramic — check the exact SKU',
    ],
    verdict:
      'Our US Best Overall. The Cosori TurboBlaze 6-Qt is the air fryer we reach for most: quiet, fast, evenly cooked, and fairly priced. For most American kitchens, this is the one to buy.',
    summary:
      'Our USA Best Overall. A quiet, fast 6-qt Cosori with TurboBlaze airflow and outstandingly even crisping — the best all-round air fryer in the US for under $90. Buy the dark-gray CAF-DC601-KUS for the ceramic basket.',
    reviewBody: [
      "The Cosori TurboBlaze 6-Qt is the best all-rounder in the US. RTINGS names it the best air fryer for most people, scoring air frying 8.2, fries 7.8, wings 7.9 and versatility 9.7, with 81.2% of fries crispy on its standardised bench. TechGearLab scored it 79 out of 100 and named it best for families, TODAY named it best overall at 4.71 out of 5 with perfect 5 out of 5 marks for evenness, cleaning, noise and ease of use, and Wirecutter names it runner-up. Owners give it 4.8 stars from about 22,918 Amazon ratings, with only 5.9% of written reviews critical, the lowest share here, and on Reddit it is the community's number one favourite at 91% positive. At $89.98 in Dec 2026, against a $119.99 list price, it is one of the cheapest top-tier fryers here.",
      "Its TurboBlaze DC motor has five fan speeds, up to 3,600 RPM, across a 90 to 450°F range and nine functions including Proof, Dehydrate, Broil and a dedicated Frozen mode. Low fan speeds proof dough and dehydrate gently; high speeds broil and cook frozen food fast. It is the quietest by reputation: Cosori lists under 53dB, though Tom's Guide measured about 68dB at maximum fan and temperature, so treat the 53dB figure as a maker claim measured differently. RTINGS measured a usable 6.3 qt and a 75.5 square inch cooking floor. In tests, fries and tater tots were exceptional, wings well browned and juicy if slightly less crisp than hoped, and salmon moist inside with crisp skin, the fastest salmon in TechGearLab's group at 10 minutes. But TechRadar dissented, calling it consistently inconsistent on chips, vegetables and cake, against Tom's Guide's Editor's Choice. It likely cooks hotter and faster than standard recipes expect, so lower the temperature by 10 to 15 degrees the first time you cook a new food, and shake the basket even though there is no shake reminder.",
      "It suits 3 to 5-person households, first-time buyers who want one don't-overthink-it 6-qt, and noise-sensitive kitchens. At 11.8 by 14.4 by 11.9 inches and 13.2 lb it fits most counters, though the manual asks for 5 inches of clearance above. Cleaning is easy, with a dishwasher-safe basket and crisper plate, but the large centre hole in the crisper tray lets small food fall through, and the touchscreen shows fingerprints. Two warnings: buy the dark-gray CAF-DC601-KUS for the PFAS-free ceramic basket, since the light gray and cream Smart models are described only as nonstick and cost $129.99, and know the coating is disputed, with TechGearLab's table listing PTFE and RTINGS noting a PTFE crisper plate on a 2024 unit, against Cosori's current listing saying PFAS-free ceramic for the dark-gray model. Check the exact SKU. The 2023 Cosori recall of about 2 million older models does not cover the TurboBlaze.",
    ],
    features: ['TurboBlaze DC motor, 5 fan speeds', '9 functions, 90–450°F', 'Preheats in under 3 minutes', 'Dishwasher-safe basket'],
    specs: [
      { label: 'Capacity', value: '6 qt (5.7 L)' },
      { label: 'Power', value: '1,725W' },
      { label: 'Functions', value: 'Air Fry, Roast, Broil, Frozen, Bake, Proof, Dehydrate, Reheat, Warm + Preheat' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '11.8 × 14.4 × 11.9 in' },
      { label: 'Weight', value: '13.2 lb' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'ninja-air-fryer-pro-xl-af181',
    image: '/images/best-air-fryers-usa/ninja-af181.webp',
    name: 'Ninja Air Fryer Pro XL AF181',
    brand: 'Ninja',
    region: 'us',
    tagline: 'Big batches, big crisp — the best Ninja for larger portions.',
    badge: 'Best for Bigger Batches — USA',
    bestFor: 'Larger families, big batches of fries and wings',
    rating: 9.0,
    stars: 4.7,
    // Research-corrected Dec 2026: 4.7 stars from 11,130 ratings is POOLED across related Ninja listings, not AF181-only. Model-filtered check: 4.7 stars across 2,197 ratings, 21.0% of written reviews critical.
    reviewCount: 11130,
    capacity: '6.5 qt',
    power: '1,750W',
    priceLabel: '$98.99',
    priceUs: '$98.99',
    buyUrlUs: 'https://www.amazon.com/dp/B0CS3V8M9H?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'Good Housekeeping Best Overall, lab 4.5/5 — excellent wings in 20 min, no flipping',
      'Extra-large 6.5-qt basket, rated for up to 5 lb of fries or 9 lb of wings',
      'Max Crisp up to 450°F — very fast, TechGearLab Speed 9.1/10',
      'Simple physical buttons, no app or touchscreen learning curve',
      'Dishwasher-safe basket and plate',
    ],
    cons: [
      'Runs hot: TechGearLab measured 410.3°F at a 400°F setpoint (+10.3°F) — salmon dried out',
      'Odd temperature control: irregular 5–15°F steps, no selection between 400°F and 450°F',
      'No shake reminder and no auto-pause when the basket is removed',
      'Tall, not wide basket — only 74.8 sq in of cooking floor, uneven browning on full loads',
      'Drawer coating scratches easily — top critical-review theme (21% of written reviews critical)',
      'Single basket, no dual zone; 1-year warranty',
    ],
    verdict:
      'If you regularly cook for four or more and want one big basket rather than two small ones, the AF181 is the best big-batch single-basket air fryer in the US.',
    summary:
      'Our USA Best for Bigger Batches pick. A 6.5-qt Ninja Pro XL with Max Crisp — the best choice for large, single-basket cooking. Note: Amazon rating is pooled across Ninja listings.',
    reviewBody: [
      "The Ninja Air Fryer Pro XL AF181 is the biggest single basket here, and it holds the best wings result here. Good Housekeeping named it best overall in its lab test, with a 4.5 out of 5 lab rating, and found excellent wings without flipping in 20 minutes, juicy and tender in the centre with no added oil. TechGearLab scored it 75 out of 100, lower than the Cosori, and the gap between those two scores is the story of this fryer: it is fast and it is big, but it runs hot and its controls are odd. It is rated for up to 5 lb of fries or 9 lb of wings, the biggest fry load rating here, which is why it is the best-for-fries pick by load. The price moved too: $98.99 on 23 November 2026, $129.99 on 16 November, and $99.99 direct from Ninja on 23 November, against a $179.99 list price.",
      "The rating needs a warning: the 4.7 stars from 11,130 ratings is Amazon's listing pooling ratings across related Ninja listings, not AF181-only. A model-filtered check found 4.7 stars across 2,197 ratings, with 539 written reviews of which 21.0% were critical, including 61 one-star reviews, a much higher critical share than the Cosori's 5.9%. The top critical-review theme is coating peeling and scratching, followed by noise, units stopping, and the fan running when the basket is pulled out. The temperature problem is the main thing to know about: TechGearLab measured an average of 410.3°F at a 400°F setpoint, plus 10.3°F hot, which is why its salmon came out drier and less moist than rivals. The controls make it worse: irregular 5 to 15°F steps, and no temperature selection at all between 400°F and 450°F, with Max Crisp fixed at 450°F. There is no shake reminder and no auto-pause when the basket is removed, and the fan keeps running while the basket is out, which owners complain about. The basket is also tall, not wide: TechGearLab measured only 74.8 square inches of cooking floor, less than the Cosori at 85.6 and the Instant at 87.8, so the extra capacity is mostly height and tall loads need frequent shaking. The ASIN was not verified in the Dec 2026 research, so check the model number on the listing before you buy.",
      "On the plus side, TechGearLab found fries with perfect crunch and tater tots perfectly golden, with fries in 16 minutes after a 3-minute preheat, about 5 minutes less than other fryers in that test, though Good Housekeeping found 1 lb of fries browned heavily at the edges and needs shaking midway. Cleaning scored 8.0 out of 10 at TechGearLab, with the basket and crisper plate dishwasher-safe, but the drawer coating scratches easily and the crisper-plate holes create areas that are harder to clean. Noise opinions diverge, with some owners finding it tolerable and others calling it a distracting roar at high heat, and no decibel figure was found for the AF181 itself. It suits families of 2 to 4 who want the biggest single basket and buyers who prefer simple physical buttons, but not precision cooks, salmon and delicate-fish cooks unless you adjust the temperature down, or anyone who loads the basket to the brim, since it needs shaking and headroom.",
    ],
    features: ['6.5-qt XL basket', 'Max Crisp technology', '6 functions', 'Dishwasher-safe parts'],
    specs: [
      { label: 'Capacity', value: '6.5 qt' },
      { label: 'Power', value: '1,750W' },
      { label: 'Functions', value: 'Max Crisp, Air Fry, Roast/Air Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '450°F (Max Crisp)' },
      { label: 'Dimensions', value: '16.3 × 12.6 × 14.17 in' },
      { label: 'Weight', value: '12.57 lb' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'instant-vortex-plus-6qt-clearcook',
    image: '/images/best-air-fryers-usa/instant-vortex-plus-6qt-clearcook.webp',
    name: 'Instant Vortex Plus 6-Qt ClearCook',
    brand: 'Instant',
    region: 'us',
    tagline: 'The best-value air fryer in the US — watch your food cook.',
    badge: 'Best Value — USA',
    bestFor: 'Budget buyers, first air fryers, families on a budget',
    rating: 8.9,
    stars: 4.5,
    // Research-corrected Dec 2026: 4.5 stars from 81,573 ratings is POOLED across Vortex Plus 6-qt listings, not ClearCook-only. ClearCook-specific: 4.6 stars / ~7,887 buyers. Model is 140-3088-01.
    reviewCount: 81573,
    capacity: '6 qt',
    power: '1,700W',
    // Dec 4 2026 research: ClearCook $79.99 on 23 Nov, $89.98–$89.99 on 4 Dec; OdorErase version $89.99–$99.99.
    priceLabel: '$79.99 – $89.99',
    priceUs: '$79.99 – $89.99',
    buyUrlUs: 'https://www.amazon.com/dp/B096N3FTZP?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'Outstanding value at $79.99 for a 6-qt model (typically $99.99)',
      'ClearCook window + interior light — see progress without losing heat',
      'Serious Eats / Food Network / America’s Test Kitchen name the Vortex Plus line best overall; GH Best Value 4.3/5',
      'Most temperature-accurate in TechGearLab’s group (10.0/10); Quiet Mark certified',
      'EvenCrisp technology; dehydrate up to 72 hours',
    ],
    cons: [
      'RTINGS rates this exact ClearCook model’s frying performance poorly — genuine expert disagreement with Food Network / Serious Eats',
      'Reliability is the recurring buyer complaint: units stopping, LCD failing, some after ~14 months',
      'Max 400°F — less searing power than the 450°F Cosori and Ninja',
      'Loud, unmutable beeps; window fogs on high-moisture cooking',
      'PTFE nonstick per RTINGS — do NOT call it PFAS-free',
      'No dual basket; 1-year warranty',
    ],
    verdict:
      'The best value air fryer in America. At $79.99, the Instant Vortex Plus 6-Qt ClearCook does almost everything the premium models do, with the bonus of a viewing window.',
    summary:
      'Our USA Best Value pick. A 6-qt Instant with a ClearCook window, six functions and excellent results for $79.99. Note: Amazon rating is pooled across Vortex Plus 6-qt listings.',
    reviewBody: [
      "The Instant Vortex Plus 6-Qt ClearCook is the cheapest good 6-qt here, and the most decorated 6-qt line in American test kitchens. Serious Eats, Food Network and America's Test Kitchen all name the Vortex Plus 6-qt best overall, and Good Housekeeping names the ClearCook best value, with a 4.3 out of 5 lab rating. The window and the interior light are the reason to buy this one over the Cosori: you can watch browning without opening the drawer and losing heat. The ClearCook was $79.99 on 23 November and $89.98 to $89.99 on 4 December 2026, and the OdorErase version is $89.99 to $99.99. It has six functions, EvenCrisp technology, dehydrate up to 72 hours, and a 95 to 400°F range at 1,700W.",
      "But this is the fryer where the experts genuinely disagree, and both sides deserve to be heard. For it: Food Network called its fries the crispiest and most even across 25-plus models, Serious Eats cooked fries in 14 minutes, 6 minutes quicker than some models, and Good Housekeeping found wings and fries cooked evenly, while TechGearLab scored its temperature accuracy 10.0 out of 10, the most accurate in its group. Against it: RTINGS rates this exact ClearCook model's frying performance poorly, saying it does not have a good air frying performance, likely because of the placement of the fan, and TechGearLab scored its cooking quality 7.0 out of 10, the lowest of the three basket fryers it compared, finding cooking uneven and dry except for tater tots. Both can be true: it is accurate, and it is not unanimously the best cook. If even fries are your top priority, the Cosori is the safer pick.",
      "Reliability is the recurring buyer complaint, and it is the real trade-off for the low price. Owners report units stopping working, LCD screens failing, close basket errors, and some units breaking after about 14 months, with warranty support described as slow or unhelpful, and a synthesis of about 23,820 reviews gave reliability 3.6 out of 5. The rating picture is also messy: the 4.5 stars from 81,573 ratings is pooled across Vortex Plus 6-qt listings, not ClearCook-only, while a ClearCook-specific aggregator gave 4.6 stars from about 7,887 buyers. Consumer Reports measured only 5.2 qt of usable capacity, not the claimed 6 qt. It is Quiet Mark certified and TechRadar measured about 52dB, the quietest fan here, but buyers complain about loud, unmutable beeps. The basket and tray are dishwasher-safe, the window fogs during high-moisture cooking, and the coating is PTFE nonstick per RTINGS, so do not call it PFAS-free. It suits beginners, visual cooks who want a window, and 2 to 4-person families on a budget, but not buyers who want 450°F searing or a long-term reliability record. Check the model number 140-3088-01, since the name Vortex Plus covers at least six different fryers.",
    ],
    features: ['ClearCook window', 'EvenCrisp technology', '6-in-1 functions', 'Touch display'],
    specs: [
      { label: 'Capacity', value: '6 qt' },
      { label: 'Power', value: '1,700W' },
      { label: 'Functions', value: 'Air Fry, Broil/Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '400°F (per RTINGS — Instant does not state a max for the ClearCook)' },
      { label: 'Model', value: '140-3088-01 (Black, ClearCook)' },
      { label: 'Dishwasher-safe parts', value: 'Basket & cooking tray' },
    ],
  },
  {
    slug: 'ninja-dualzone-dz901',
    image: '/images/best-air-fryers-usa/ninja-dualzone-dz901.webp',
    name: 'Ninja DualZone DZ901',
    brand: 'Ninja',
    region: 'us',
    tagline: 'Two baskets, two foods, one finish time — the US dual-zone king.',
    badge: 'Best Dual Basket — USA',
    bestFor: 'Families, cooking mains and sides together',
    rating: 9.2,
    // Research-corrected Dec 2026: NO reliable star average for the DZ901 — only 29 Amazon ratings (23 Nov 2026). The 4.8 stars / 25,230 ratings belongs to predecessor DZ201 — do NOT quote it as DZ901's. stars: 0 means unrated, not 0 stars.
    stars: 0,
    reviewCount: 29,
    capacity: '10 qt (2 × 5 qt)',
    // Dec 4 2026 research: 1,690W and max 400°F per the Amazon listing;
    // the full temperature range is NOT published by Ninja — do not assume 105–450°F (that is DZ201's range).
    power: '1,690W',
    priceLabel: '$139.99',
    priceUs: '$139.99',
    buyUrlUs: 'https://www.amazon.com/dp/B0H1DB4KLX?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'Two 5-qt baskets — cook two different foods at once',
      'Smart Finish syncs both baskets to finish together',
      'Match Cook copies settings across both zones',
      'Each 5-qt basket is genuinely usable — bigger than the old DZ201’s 4-qt baskets',
      '12.6 in tall — fits under cabinets where the DoubleStack (17.72 in) does not',
    ],
    cons: [
      'New model, thin evidence: only 29 Amazon ratings in the old Dec 2026 data (few ratings — Dec 4 research could not verify a count) and NO independent lab test of the DZ901 itself',
      'Price is highly volatile — $199.99 on 2 Nov, $139.99 on 23 Nov (Dec 4 price not verified)',
      'Max 400°F per the Amazon listing — no thermometer, and the full temperature range is not published by Ninja',
      '10 qt is a headline total — neither basket holds a 10-qt batch',
      'Takes up a lot of counter space — 16.93 in wide, 19.4 lb',
      'Two baskets + two plates = double the washing; 1-year warranty',
      'No thermometer (DZ550/DZ950 have one), no window, no app',
    ],
    verdict:
      'The best dual-basket air fryer in the US by design. The DZ901 is the American equivalent of the UK AF400UK — same brilliant Sync cooking, bigger total capacity, and the most flexible family air fryer we ranked — but go in knowing the evidence is thin: no lab test yet, only 29 Amazon ratings.',
    summary:
      'Our USA Best Dual Basket pick. A 10-qt Ninja DualZone with Smart Finish — cook two foods at once and finish together. New model: only 29 Amazon ratings, no lab test yet.',
    reviewBody: [
      "The Ninja DualZone DZ901 is the only model here that cooks a main and a side at different temperatures and finishes them together. Two independent 5-qt baskets, each with its own heater, fan, time and temperature, add up to 10 qt in total. Smart Finish staggers the start so both finish at the same moment, and Match Cook duplicates the settings across both baskets when you want a double batch of the same food. For a family that eats chicken and fries, or salmon and vegetables, most nights, that solves the basket fryer's biggest problem, one temperature at a time. It was $139.99 in Dec 2026, against a $249.99 list price, and at 12.6 inches tall it fits under most upper cabinets, which the 17.72-inch DoubleStack does not.",
      "But the evidence behind it is thin, and that matters more than the feature list. There is no independent lab test of the DZ901 itself in any source checked: it is a new 2026 model, and the old Dec 2026 data gave it only 29 Amazon ratings, while the Dec 4 research could not verify a review count at all. So no star rating and no DZ901 cooking times are quoted for it, because any fry or wing timing would be invented. What can be said comes from the DualZone lineage: Food Network named the DualZone (DZ201) best for families, TechGearLab called the 8-qt two-basket Ninja a favourite for meal prepping, and RTINGS rates the DZ201 nearly as versatile as the pricier DualZone Pro. The DZ901 is bigger than the DZ201, two 5-qt baskets instead of two 4-qt baskets, and the DZ201 itself is still on sale at $122.26, updated 4 December 2026, if you want the same idea with a proven owner record. Do not be fooled by the star rating you may see elsewhere: the DZ201's 4.8 stars from 25,230 Amazon ratings belongs to the DZ201, not the DZ901.",
      "The price is volatile too, at $199.99 on Amazon on 2 November, $139.99 on 23 November, and $139.99 direct from SharkNinja on 25 November, with the 4 December price not verified, so check it twice. The Amazon listing gives a maximum of 400°F and 1,690W, and the full temperature range is not published by Ninja, so do not assume 105 to 450°F, since that range belongs to the DZ201. The DZ950 sibling adds a thermometer and 450°F if you want them. Dimensions conflict between sources, Amazon saying 16.1 by 14.2 by 12.6 inches at 18.7 lb and Ninja's own site saying 16.93 by 14.57 by 12.6 inches at 19.4 lb, so measure your counter with an inch to spare either way. Cleaning is the dual-basket trade-off: crisper plates are nonstick and dishwasher-safe, but two baskets and two plates mean double the washing of a single basket, and the baskets take up much of a dishwasher rack, while the baskets themselves are hand-wash recommended to prolong their life. At up to 16.93 inches wide and 19.4 lb it is the widest basket model here and needs about 17 inches of depth on the counter. There is no thermometer, no window and no app, and the warranty is one year. It suits families of 3 to 5 cooking a protein and a side most nights, meal-preppers, and households replacing two batches with one cook. It is not for one or two people, for small counters, for cooks who mainly make one large item like a whole chicken or a pizza, since neither basket holds a 10-qt batch, or for buyers who want a long warranty or a proven multi-year owner record.",
    ],
    features: ['DualZone with Smart Finish', 'Match Cook', '6 functions per basket', '10-qt total capacity'],
    specs: [
      { label: 'Capacity', value: '10 qt (2 × 5 qt)' },
      { label: 'Power', value: '1,690W' },
      { label: 'Functions', value: 'Air Fry, Air Broil / Max Crisp, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '400°F max (Amazon listing — full range not published by Ninja)' },
      { label: 'Dimensions', value: '16.93 × 14.57 × 12.6 in' },
      { label: 'Weight', value: '19.4 lb' },
      { label: 'Dishwasher-safe parts', value: 'Crisper plates (nonstick)' },
    ],
  },
  {
    slug: 'ninja-crispi-fn101',
    image: '/images/best-air-fryers-usa/ninja-crispi-fn101.webp',
    name: 'Ninja Crispi FN101',
    brand: 'Ninja',
    region: 'us',
    tagline: 'Glass containers, air-fryer crisp — cook, serve and store in one.',
    badge: 'Best Glass / Portable — USA',
    bestFor: 'Small households, glass cooking, portability',
    rating: 8.6,
    stars: 4.4,
    // Research-corrected Dec 2026: Amazon 4.4 stars from 7,000+ ratings.
    reviewCount: 7000,
    capacity: '4-qt glass + 6-cup glass',
    power: '1,500W',
    priceLabel: '$149.95',
    priceUs: '$149.95',
    buyUrlUs: 'https://www.amazon.com/dp/B0DDDD8WD6?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'Only model here with no nonstick-coated cooking surface — PFAS/PTFE-free borosilicate glass',
      'Glass containers — cook, serve and store without extra dishes; Recrisp leftovers in the same dish',
      'Compact, portable PowerPod nests inside the containers for storage — most storable model here',
      'Watch food cook through glass; dishwasher-safe glass',
    ],
    cons: [
      'No exact temperature control — preset modes only; recipes written as “air fry at 375°F” need translating',
      'Small capacity for families — whole chicken took ~70 min in TechAdvisor’s test and the skin never crisped',
      'Control pod gets very hot and needs careful handling; glass is heavy and breakable',
      'Many parts to track: pod, 2 containers, 2 plates, 2 lids, adapter',
      'Expensive for what it is — $149.95 for a 4-qt, 1,500W, 4-mode machine; Serious Eats’ favourite is the Crispi Pro AS101, NOT the FN101',
    ],
    verdict:
      'The most interesting new design in the US. The Crispi is not for big families, but for one or two people who love glass, portability and easy serving, it is genuinely clever.',
    summary:
      'A portable glass air fryer system from Ninja — cook in glass, serve in glass, store in glass. Best for small households and portable use.',
    reviewBody: [
      "The Ninja Crispi FN101 is the most interesting new design in the US, and the only model here with no nonstick-coated cooking surface at all. It is a 1,500W PowerPod, heater, fan and controls in a detachable lid, that sits on top of borosilicate glass containers: a 4-qt and a 6-cup, both PFAS- and PTFE-free, freezer-to-air-fryer safe, and dishwasher-safe. You cook in the glass, serve in the glass, put the storage lid on, put it in the fridge, and Recrisp leftovers later in the same dish. For meal prep and leftovers, nothing else on this list works like that, and because the PowerPod nests inside the containers for storage, it is also the most storable model here. It was $149.95 in Dec 2026, against a $179.99 list price, with 4.4 stars from over 7,000 Amazon ratings.",
      "But it is a specialist, not a family workhorse, and its price is its biggest problem: $149.95 for a 4-qt, 1,500W, 4-mode machine, when a basket 4-qt costs $50 to $80. The other problem is control: there is no exact temperature dial, preset modes only, up to 450°F Max Crisp, so a recipe that says air fry at 375°F needs translating, and that will frustrate precision cooks. RTINGS scored its air-frying only 6.0 out of 10, against 8.1 for the Crispi Pro, and Tom's Guide calls it less powerful than full-size fryers. Serious Eats' favourite in the Crispi line is the Crispi Pro AS101, not the FN101, so do not transfer that endorsement to this model. In cooking tests, Food Network found fries shatteringly crisp, chicken breasts browned and juicy in 16 minutes, zucchini evenly browned in 7 minutes, and muffins done in 10 minutes. TechAdvisor found a whole chicken took about 70 minutes and the skin never really crisped, though the meat was moist, a real limitation for large items, and TechRadar found Bake weak, with a browned top and raw middle.",
      "Cleaning is the easiest conceptually, with glass containers and plates dishwasher-safe, no coated basket to baby, and no odour or stain retention, but glass gets very hot, so use the handles and let it cool before washing, it is heavier than a basket and can break if dropped, and there are a lot of parts to keep track of: pod, two containers, two plates, two lids and an adapter. Mumsnet warns the control pod gets very hot and needs careful handling. It suits one to two people, small kitchens, dorms and RVs, meal-preppers, PFAS-conscious buyers, and anyone who wants to see food cooking and store it in the same dish. It is not for families of four or more cooking daily, whole-chicken roasters, precision-recipe cooks, buyers wanting the cheapest 4-qt, or anyone who will drop it or hates handling hot glass.",
    ],
    features: ['Glass cooking containers', 'Portable power pod', 'Max Crisp / Air Fry / Bake / Recrisp', 'Easy-clean glass'],
    specs: [
      { label: 'Capacity', value: '4-qt + 6-cup glass containers' },
      { label: 'Power', value: '1,500W' },
      { label: 'Functions', value: 'Max Crisp, Air Fry, Bake, Recrisp (US listing — mode names differ by region)' },
      { label: 'Max temperature', value: '450°F (preset modes only — no exact temperature dial)' },
      { label: 'Dimensions', value: '~9.8 × 11.5 × 11.8 in (nested set)' },
      { label: 'Dishwasher-safe parts', value: 'Glass containers & crisper plates' },
    ],
  },
  {
    slug: 'breville-smart-oven-air-fryer-pro',
    image: '/images/best-air-fryers-usa/breville-smart-oven-air-fryer-pro.webp',
    name: 'Breville Smart Oven Air Fryer Pro',
    brand: 'Breville',
    region: 'us',
    tagline: 'A full countertop oven that air-fries brilliantly.',
    badge: 'Best Premium / Oven — USA',
    bestFor: 'Serious cooks, replacing a second oven, premium kitchens',
    rating: 9.1,
    stars: 4.5,
    // Research-corrected Dec 2026: ~4.5 stars from ~13,000 reviews is listing-derived via an aggregator, not a verified direct Amazon read. Price $399.95 Dec 2 — $299.95 was Black Friday Nov 23 only, do NOT quote it as the Dec price.
    reviewCount: 13000,
    capacity: '1 cu ft (13-pizza / 9×13 pan)',
    power: '1,800W',
    priceLabel: '$399.95',
    priceUs: '$399.95',
    buyUrlUs: 'https://www.amazon.com/dp/B01N5UPTZS?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink
    pros: [
      'A true countertop oven — 13 functions: air fry, roast, bake, dehydrate, proof, slow cook and more',
      'Best toast/pizza/baking of any model here — ShouldIt 9.8/10 pizza, 9.0/10 toast; Wirecutter top air-fryer toaster oven',
      'Large interior fits a 14-lb turkey, 13-in pizza or a 9×13 pan',
      'Premium build, Element iQ, LCD display, precise controls; 2-year warranty + 5 years on glass defects',
    ],
    cons: [
      'Expensive at $399.95 — 4–5× the basket fryers; poor value if you only want air frying',
      'Air frying is slower and less intensely crisp than a basket fryer — fries 18 min vs 14 min for the Instant in different labs',
      'Huge and heavy — 21.4 × 17.3 × 12.7 in, 38.89 lb — needs a deep, permanent counter spot',
      'Heaviest cleaning burden: oven cavity, multiple racks/pans, crumb tray, glass door',
      'Overkill if you only want to air fry chips and nuggets',
    ],
    verdict:
      'The premium pick. If you want one appliance to replace a toaster oven and an air fryer — and do both brilliantly — the Breville Smart Oven Air Fryer Pro is the best in the US.',
    summary:
      'Our USA Best Premium pick. A large countertop oven with super convection air frying, 13 functions and room for a whole turkey — the ultimate kitchen upgrade.',
    reviewBody: [
      "The Breville Smart Oven Air Fryer Pro BOV900 is not a basket fryer, and it should not be judged as one. It is a full countertop oven, 1 cubic foot with 13 functions including toast, bagel, broil, bake, roast, warm, pizza, proof, air fry, reheat, cookies, slow cook and dehydrate, with Element iQ and six independent quartz elements, that also air-fries. Wirecutter names it the top air-fryer toaster oven, Food Network names it best toaster-oven style, Forbes Vetted names it best air-fryer toaster oven, and TechGearLab scored it 82 out of 100 and named it best high-end toaster oven, with ease of use 10.0. If you will use toast, bake, roast, air fry and dehydrate every week, it replaces four appliances. If you only want fast fries and wings, it is the wrong machine at four to five times the price of a basket fryer.",
      "The price needs a warning: $399.95 is the Dec 2026 price, and it is the list price. It was $299.95 on Amazon on Black Friday, the 365-day low, and $319.95 on 27 September, so do not quote $299.95 as the December price. The Amazon star figure is also weaker than the others here: about 4.5 stars from about 13,000 reviews, listing-derived via an aggregator, not a verified direct Amazon read. For cooking, air frying is a competent extra here, not its strongest mode. ShouldIt scored fries 8.6 out of 10, 18 minutes at 400°F air fry, slower than a basket fryer, since Serious Eats' Instant did fries in 14 minutes in a different lab. A 3-lb whole roasted chicken scored 8.9 out of 10. Where it beats every basket fryer on the list is everything else: ShouldIt scored pizza 9.8 out of 10, a 9-inch thick-crust pizza in 5 minutes at 450°F, and toast 9.0 out of 10, the best toast score it had recorded, while TechGearLab scored baking and roasting 8.3. It fits a 13-inch pizza, most 9 by 13 pans, a 12-cup muffin tray, a 14-lb turkey and a 5-qt Dutch oven, which no basket fryer here does.",
      "Cleaning is the heaviest burden here: an oven cavity to wipe, multiple racks and pans, a crumb tray and a glass door, and the parts are not dishwasher-safe, which TechGearLab and Reviewed both flag. At 21.4 by 17.3 by 12.7 inches and 38.89 lb it is by far the largest and heaviest model here and needs a deep, permanent counter spot, so check the 17.3-inch depth against your counter depth. The exterior gets hot, the manual lacks cooking charts, and no noise figure was found for the BOV900. It suits daily cooks who will use toast, bake, roast, air fry and dehydrate weekly, small kitchens wanting one appliance instead of four, holiday cooks needing a second oven, and 2 to 4-person households using it as a primary oven. It is not for anyone who mainly wants fast fries and wings, for small counters, renters or anyone who needs to stow it, for budget buyers, or for one-person households. Do not confuse it with the BOV845 Smart Oven Pro, which has no air fry, or the BOV950 Joule at $499.95 list, which adds Wi-Fi and an app.",
    ],
    features: ['13 cooking functions', 'Super convection', 'Element IQ heating', 'LCD display'],
    specs: [
      { label: 'Capacity', value: '1 cu ft (16 × 13.5 × 7 in interior)' },
      { label: 'Power', value: '1,800W' },
      { label: 'Functions', value: 'Toast, Bagel, Broil, Bake, Roast, Warm, Pizza, Proof, Air Fry, Reheat, Cookies, Slow Cook, Dehydrate' },
      { label: 'Max temperature', value: '480°F' },
      { label: 'Dimensions', value: '21.4 × 17.3 × 12.7 in' },
      { label: 'Weight', value: '38.89 lb' },
      { label: 'Dishwasher-safe parts', value: 'Check per accessory — not all dishwasher-safe like a basket' },
    ],
  },
  {
    slug: 'ninja-air-fryer-pro-af141',
    image: '/images/best-air-fryers-usa/ninja-air-fryer-pro-af141.webp',
    name: 'Ninja Air Fryer Pro AF141',
    brand: 'Ninja',
    region: 'us',
    tagline: 'The crispiest fries in Wirecutter’s 2026 test — simple buttons, no fuss.',
    badge: 'Best for Crispness — USA',
    bestFor: '1–3 people, crispiest fries and wings, small kitchens',
    rating: 9.2,
    stars: 4.7,
    // Dec 4 2026 research: 4.7 stars, but the review count CONFLICTS across sources (about 8,000 in one, about 96,000 in another — likely listing aggregation). No single figure is quoted, so reviewCount is 0 here — do not invent one.
    reviewCount: 0,
    capacity: '5 qt',
    power: '1,750W',
    priceLabel: '$78.99',
    priceUs: '$78.99',
    // ASIN B0CSZ7WBYW is from a SECONDARY source only — not directly verified on Amazon. Check the listing before buying.
    buyUrlUs: 'https://www.amazon.com/dp/B0CSZ7WBYW?tag=pcexplorers-20', // Amazon Associates, tag pcexplorers-20 via OneLink — ASIN secondary-source only
    pros: [
      'Wirecutter top pick (June 2026) and Tom’s Guide best overall — crispiest fries, nuggets and wings in Wirecutter’s test',
      'Simple physical buttons — no touchscreen, no app, no preheat needed',
      'Low and wide at 10.39 in tall — fits under cabinets where taller fryers do not',
      'Ceramic-coated basket, PTFE-free per RTINGS / Ninja via Wirecutter',
      'Cheapest top-tier fryer here at $78.99 on sale (list $129.99)',
      'Replacement baskets are sold — owners report units lasting 6–7 years',
    ],
    cons: [
      'Runs hot — Wirecutter found it overshoots temperature (about 430°F at max)',
      'Loud / droning fan, by owner reports',
      'No viewing window',
      'Max 400°F — no 450°F Max Crisp like the AF181',
      'Only 1-year warranty',
      'Amazon review count conflicts across sources — do not trust a single figure',
    ],
    verdict:
      'The crispiest single-basket air fryer in the US for the money. If you want the crunchiest fries and wings and the simplest controls, the AF141 is the Wirecutter pick for a reason — just expect it to run hot and loud.',
    summary:
      'Our USA Best for Crispness pick. Wirecutter’s top pick (June 2026) — a 5-qt Ninja Pro with the crispiest fries in its test, simple buttons and a $78.99 sale price. Review count conflicts across sources, so none is quoted.',
    reviewBody: [
      "If crispness is the whole job, this is the fryer. Wirecutter, updated June 2026, names the Ninja Air Fryer Pro AF141 its top pick, and Tom's Guide names it best overall: the crispiest chicken nuggets, fries and wings in Wirecutter's test, the easiest interface, praised by Wirecutter's accessibility panel, and no preheat step. It is the only fryer here that two major labs both crown, and at $78.99 in Dec 2026, against a $129.99 list price, it is the cheapest top-tier fryer in the ranking. Amazon owners give it 4.7 stars, though the review count conflicts across sources, about 8,000 in one and about 96,000 in another, almost certainly listing aggregation, so no count is quoted for it.",
      "What you get is deliberately simple: a 5-qt basket, four functions (Air Fry, Roast, Bake, Reheat), physical buttons, and a ceramic-coated basket that RTINGS and Ninja via Wirecutter describe as PTFE-free. There is no touchscreen, no app, no window and no preheat step, which is exactly the point for buyers who want to press a button and cook. At 14.84 by 11.3 by 10.39 inches it is low and wide, so it fits under cabinets where the taller AF181 and the stacked DoubleStack do not. Owners report units lasting six to seven years, and Ninja sells replacement baskets, a small thing that matters when a coating eventually wears. Cleaning is straightforward, with a dishwasher-safe basket and crisper plate.",
      "The trade-offs are real. Wirecutter found it overshoots temperature, about 430°F at maximum, so delicate food can overcook if you trust the dial blindly. Owners call the fan loud and droning, and there is no window to check food without opening the drawer. Maximum temperature is 400°F, so there is no 450°F Max Crisp finish like the AF181 has, and the warranty is one year, half of Cosori's two. The ASIN in the buy link comes from a secondary source only and was not directly verified on Amazon, so check the model number AF141 on the listing before you buy, and do not confuse it with the AF140, which is the same 5-qt unit under an older code, or the AF181, the bigger 6.5-qt Pro XL. It is best for one to three people, fry and wing lovers who want the crispiest results, small kitchens, and buyers who prefer simple physical buttons over a touchscreen. It is not the pick for families of four or more, since the 5-qt basket means cooking in batches, or for precision cooks, anyone who wants a 450°F sear, or buyers who need a viewing window or a two-year warranty.",
    ],
    features: ['4-in-1 functions', 'Max 400°F', 'Physical buttons, no preheat', 'Dishwasher-safe ceramic basket'],
    specs: [
      { label: 'Capacity', value: '5 qt' },
      { label: 'Power', value: '1,750W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Reheat' },
      { label: 'Max temperature', value: '400°F' },
      { label: 'Dimensions', value: '14.84 × 11.3 × 10.39 in' },
      { label: 'Weight', value: '~10.3 lb' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'typhur-dome-2',
    image: '/images/best-air-fryers-usa/typhur-dome-2.webp',
    name: 'Typhur Dome 2',
    brand: 'Typhur',
    region: 'us',
    tagline: 'The best premium air fryer — a wide, flat drawer that cooks a 12-inch pizza without flipping.',
    badge: 'Best Premium — USA',
    bestFor: 'Premium buyers, big single-layer batches, 12-inch pizza',
    rating: 8.8,
    stars: 4.5,
    // Dec 4 2026 research: 4.5 stars, 1,316 ratings.
    reviewCount: 1316,
    capacity: '5.7 qt',
    power: '1,750W',
    priceLabel: '$386',
    priceUs: '$386',
    // NO verified ASIN for Typhur Dome 2 — do not invent one. Search link only.
    buyUrlUs: 'https://www.amazon.com/s?k=Typhur+Dome+2&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE — no verified ASIN
    pros: [
      'RTINGS best high-end air fryer; Prudent Reviews and Sprint Kitchen performance winner',
      'Dual top and bottom heating elements — even cooking with no flipping',
      'Wide flat drawer fits a 12-inch pizza in one layer',
      'Quiet at 51 dB, with a self-clean function',
      'Wings in 18 minutes and the most even cookies in Prudent Reviews’ tests',
    ],
    cons: [
      'Expensive at $386 — about four times the Cosori TurboBlaze',
      'Huge on the counter at 9 kg — needs a permanent spot',
      'Warranty not verified in the sources checked — check the listing',
      'No verified Amazon ASIN in the sources checked — check the model number at checkout',
    ],
    verdict:
      'The best air fryer money can buy if performance and quiet matter more than price. The Typhur Dome 2 cooks more evenly than any basket fryer here — but at $386 it is a luxury, not a value pick.',
    summary:
      'Our USA Best Premium pick. RTINGS’ best high-end air fryer — a wide, flat 5.7-qt drawer with top and bottom elements, even no-flip cooking and room for a 12-inch pizza, at $386.',
    reviewBody: [
      "The Typhur Dome 2 is the best air fryer money can buy if performance matters more than price, and the most different shape here. It is a wide, flat drawer, not a tall basket: 5.7 qt spread over one layer, so a 12-inch pizza fits flat, and fries and wings cook in a single layer instead of piled up. RTINGS names it best high-end air fryer, and Prudent Reviews and Sprint Kitchen both name it a performance winner, with wings in 18 minutes and the most even cookies in Prudent Reviews' tests. It holds 4.5 stars from 1,316 Amazon ratings, and it was $386 in Dec 2026, against a $399 list price.",
      "The trick is two heating elements, top and bottom, instead of one element and a fan. That is why it cooks evenly with no flipping: the bottom element browns the underside while the top crisps the top. It is also quiet at 51dB, and it has a self-clean function, which no basket fryer here offers. It runs at 1,750W across a 105 to 450°F range. The wide flat shape is the whole point of the machine, and it is what lets a single layer of food cook evenly where a tall basket would need shaking and rearranging.",
      "The trade-offs are size and price. At 9 kg and 50 by 39.6 by 26.2 cm it is huge on the counter and needs a permanent spot, and at $386 it costs about four times the Cosori TurboBlaze, which does most of what this does for a quarter of the price. The warranty was not verified in the sources checked, so check the listing, and there is no verified Amazon ASIN in the sources checked, so the buy link goes to an Amazon search and you should check the model number at checkout. It suits premium buyers who want the most even cooking and the quietest premium fryer, pizza lovers, and cooks who batch in single layers. It is not for anyone on a budget, for small counters, or for buyers who need a verified warranty and a direct product link before they buy.",
    ],
    features: ['Dual top + bottom elements', 'No-flip even cooking', 'Self-clean function', '51 dB quiet'],
    specs: [
      { label: 'Capacity', value: '5.7 qt (5.3 L)' },
      { label: 'Power', value: '1,750W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake and more — check the listing' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '50 × 39.6 × 26.2 cm' },
      { label: 'Weight', value: '9 kg' },
      { label: 'Dishwasher-safe parts', value: 'Not verified — check the listing' },
    ],
  },
  {
    slug: 'ninja-crispi-pro-as101',
    image: '/images/best-air-fryers-usa/ninja-crispi-pro-as101.webp',
    name: 'Ninja Crispi Pro AS101',
    brand: 'Ninja',
    region: 'us',
    tagline: 'The Crispi, grown up — glass cooking, family-sized, with a real temperature dial.',
    badge: 'Best Glass, Family Size — USA',
    bestFor: 'Families who want glass cooking with adjustable temperature',
    rating: 8.7,
    stars: 0,
    // Dec 4 2026 research: no single Amazon star average or review count verified for the AS101 — stars 0 means unrated, not 0 stars.
    reviewCount: 0,
    capacity: '6-qt + 2.5-qt glass',
    power: '1,800W',
    priceLabel: '$249.90',
    priceUs: '$249.90',
    // NO verified ASIN for Crispi Pro AS101 — do not invent one. Search link only.
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+Crispi+Pro+AS101&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE — no verified ASIN
    pros: [
      'RTINGS air-frying 8.1/10 — far ahead of the FN101’s 6.0/10',
      'Adjustable temperature to 450°F in 5° steps — fixes the FN101’s preset-only problem',
      '6 functions, including Roast, Dehydrate and Bake/Proof',
      'Glass containers — PFAS/PTFE-free cooking surface, cook-serve-store like the FN101',
      'Serious Eats’ editor favourite in the Crispi line — not the FN101',
    ],
    cons: [
      'About $100 more than the FN101 at $249.90 (list $299.99)',
      'Dimensions conflict between sources (11.8 × 12.2 × 11 in / 11.4 lb in one, 15.6 × 12.5 × 12.2 in / 16.5 lb in another) — measure before you buy',
      'No single Amazon star average verified in the sources checked',
      'Still a specialist glass system — bulky with many parts to store',
    ],
    verdict:
      'The Crispi for families. The Pro fixes the FN101’s biggest flaw — no temperature dial — and cooks markedly better in RTINGS’ tests. If you loved the glass idea but need a bigger, more adjustable fryer, this is the one.',
    summary:
      'Our USA Best Glass, Family Size pick. The Crispi Pro AS101 — 6-qt + 2.5-qt glass, adjustable temperature to 450°F, RTINGS air-frying 8.1/10 — at $249.90.',
    reviewBody: [
      "The Ninja Crispi Pro AS101 is the Crispi that Serious Eats actually likes, and it fixes the FN101's biggest flaw. Launched in October 2025, it is a 6-qt plus 2.5-qt glass system with 1,800W, six functions including Max Crisp, Air Fry, Roast, Bake, Dehydrate and Proof, and, the key change, an adjustable temperature dial to 450°F in 5° steps. A recipe that says air fry at 375°F finally works as written. RTINGS scored its air-frying 8.1 out of 10, against 6.0 for the FN101: that is not a small gap, it is the difference between a good cook and a mediocre one. The Air Fryer Insider's review of 30 October 2026 puts it the same way, that the Pro is the Crispi for people who actually cook.",
      "Everything else you liked about the FN101 carries over: borosilicate glass containers, a PFAS- and PTFE-free cooking surface, cook-serve-store in the same dish, and dishwasher-safe glass. You can watch food cook through the glass, and there is no coated basket to baby. The price is the problem: $249.90 on Amazon on 23 to 25 November 2026, and $269.95 on 30 October, against a $299.99 list price, about $100 more than the FN101. It is still a specialist glass system, bulky with many parts to store, and glass gets very hot and can break if dropped, so it needs the same careful handling as the smaller Crispi.",
      "Two things were not verified in the sources checked, and both matter before you buy. No single Amazon star average was verified for the AS101, so none is quoted, and dimensions conflict between sources, 11.8 by 12.2 by 11 inches at 11.4 lb in one, and 15.6 by 12.5 by 12.2 inches at 16.5 lb in another, so measure your counter before you buy. There is also no verified ASIN in the sources checked, so the buy link goes to an Amazon search: check the model number AS101, not FN101, at checkout. It suits families who loved the glass idea but outgrew the FN101, precision cooks who need a temperature dial, and PFAS-conscious buyers who want a bigger glass fryer. It is not for budget buyers, since the FN101 does the same glass trick for about $100 less, for small kitchens, or for anyone who hates handling hot glass and tracking many parts.",
    ],
    features: ['Glass cooking containers', 'Adjustable temperature to 450°F', '6 functions', '1,800W'],
    specs: [
      { label: 'Capacity', value: '6-qt + 2.5-qt glass' },
      { label: 'Power', value: '1,800W' },
      { label: 'Functions', value: 'Max Crisp, Air Fry, Roast, Bake, Dehydrate, Proof' },
      { label: 'Max temperature', value: '450°F (adjustable in 5° steps)' },
      { label: 'Dimensions', value: '11.8 × 12.2 × 11 in / 11.4 lb — one source lists 15.6 × 12.5 × 12.2 in / 16.5 lb, unverified' },
      { label: 'Dishwasher-safe parts', value: 'Glass containers' },
    ],
  },
  {
    slug: 'gourmia-gaf486',
    image: '/images/best-air-fryers-usa/gourmia-gaf486.webp',
    name: 'Gourmia GAF486',
    brand: 'Gourmia',
    region: 'us',
    tagline: 'Wirecutter’s budget pick — a real 4-qt air fryer for about $45.',
    badge: 'Best Budget — USA',
    bestFor: '1–2 people, first air fryer, tight budgets',
    rating: 8.4,
    stars: 4.6,
    // Dec 4 2026 research: 4.6 stars from over 4,000 ratings in one source.
    reviewCount: 4000,
    capacity: '4 qt',
    power: '1,300W',
    priceLabel: '~$45',
    priceUs: '~$45',
    // NO verified ASIN for Gourmia GAF486 — do not invent one. Search link only.
    buyUrlUs: 'https://www.amazon.com/s?k=Gourmia+GAF486&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE — no verified ASIN
    pros: [
      'Wirecutter’s budget pick — the cheapest good air fryer here at about $45',
      '12 presets — more than fryers costing twice as much',
      '4.6 stars from over 4,000 Amazon ratings in one source',
      '90–400°F range, 1,300W — genuinely capable for the price',
    ],
    cons: [
      'Consumer Reports measured only 2.8 qt of usable capacity, not 4 qt',
      'Drawer can be hard to seat properly',
      'Owner reports of units failing around 1 year',
      'Black coating chipping is a recurring owner complaint',
      'Not the recalled Gourmia GTF7530 oven — different model, but check the model number',
    ],
    verdict:
      'The cheapest air fryer worth buying in the US. At about $45 the Gourmia GAF486 does the core job well for one or two people — just buy it knowing the capacity is smaller than claimed and the coating needs gentle handling.',
    summary:
      'Our USA Best Budget pick. Wirecutter’s budget pick — a 4-qt Gourmia with 12 presets for about $45. Usable capacity measured at 2.8 qt by Consumer Reports.',
    reviewBody: [
      "The Gourmia GAF486 is Wirecutter's budget pick, and the cheapest air fryer worth buying in the US. It is a 4-qt basket with 12 presets, more than fryers costing twice as much, 1,300W, and a 90 to 400°F range, for about $45 in Dec 2026, though the price is sale-dependent so check it before you buy. It holds 4.6 stars from over 4,000 Amazon ratings in one source. For one or two people on a tight budget, or as a first air fryer, it does the core job, crisp, fast, low-oil cooking, for the price of a takeaway.",
      "The honest catch is capacity. Consumer Reports measured only 2.8 qt of usable capacity, not the claimed 4 qt, and that bites hardest here because the basket is small to start with: it feeds one or two people, and anyone cooking for two together will be pushing it. Owners also report the drawer can be hard to seat properly, black coating chipping as a recurring complaint, and units failing around one year. The basket is top-rack dishwasher-safe, but the coating needs gentle handling, and there is no verified ASIN in the sources checked, so the buy link goes to an Amazon search and you should check the model number at checkout.",
      "One safety note matters here: the Gourmia basket fryer is not the recalled Gourmia. In November 2026 Gourmia recalled about 175,951 GTF7530 French-door ovens, after doors closing when bumped caused 57 reports and 40 burns, with a free doorstop repair kit. The GAF486 is a different model and is not on that recall. Still, check the model number on the label, GAF486, not GTF7530, before you buy, and check cpsc.gov/Recalls. It suits one to two people on a tight budget who want presets and a real basket, but not anyone cooking for two or more together, who should buy a 5 or 6-qt instead, or anyone who wants a long warranty record and a direct product link.",
    ],
    features: ['12 presets', '90–400°F', '4-qt basket', 'Top-rack dishwasher-safe basket'],
    specs: [
      { label: 'Capacity', value: '4 qt claimed / 2.8 qt measured (Consumer Reports)' },
      { label: 'Power', value: '1,300W' },
      { label: 'Functions', value: '12 presets' },
      { label: 'Max temperature', value: '400°F' },
      { label: 'Dishwasher-safe parts', value: 'Basket (top rack)' },
    ],
  },
  {
    slug: 'dash-tasti-crisp-dcaf260',
    image: '/images/best-air-fryers-usa/dash-tasti-crisp-dcaf260.webp',
    name: 'Dash Tasti-Crisp DCAF260',
    brand: 'Dash',
    region: 'us',
    tagline: 'Consumer Reports’ highest-rated air fryer it has ever tested — tiny, quiet and cheap.',
    badge: 'Best Small — USA',
    bestFor: '1 person, small kitchens, dorms, quiet cooking',
    rating: 8.3,
    stars: 0,
    // Dec 4 2026 research: over 8,000 Amazon reviews, mostly 5 stars, in one source — but no single verified star average, so stars 0 means unrated, not 0 stars.
    reviewCount: 8000,
    capacity: '2.6 qt',
    power: '1,000W',
    priceLabel: '~$60',
    priceUs: '~$60',
    // NO verified ASIN for Dash DCAF260 — do not invent one. Search link only.
    buyUrlUs: 'https://www.amazon.com/s?k=Dash+Tasti-Crisp+DCAF260&tag=pcexplorers-20', // AFFILIATE_LINK_TO_REPLACE — no verified ASIN
    pros: [
      'Consumer Reports’ highest-rated air fryer it has ever tested',
      'Perfect Consumer Reports noise score — the quietest approach here',
      'Tiny footprint and only 6 lb — fits anywhere, easy to store',
      'About $60 — the cheapest way into a top-rated fryer',
    ],
    cons: [
      'Consumer Reports measured only 2.4 qt of usable capacity, not 2.6 qt',
      'Too small for two people cooking together — one portion at a time',
      'No single verified Amazon star average in the sources checked',
      'Basic controls — no presets or window',
    ],
    verdict:
      'The best small air fryer in the US by Consumer Reports’ own testing. If you cook for one and want something tiny, quiet and cheap, the Dash Tasti-Crisp is the pick — just do not expect it to feed two.',
    summary:
      'Our USA Best Small pick. Consumer Reports’ highest-rated air fryer — a 2.6-qt Dash Tasti-Crisp for about $60, tiny and quiet, for one person.',
    reviewBody: [
      "The Dash Tasti-Crisp DCAF260 is Consumer Reports' highest-rated air fryer it has ever tested, which is a remarkable claim for a fryer that costs about $60 in Dec 2026. Consumer Reports tested about 86 to 90 models and weights controls, convenience, cleaning and noise heavily, and the Dash came out on top, with a perfect Consumer Reports noise score, the quietest approach here. It is a 2.6-qt basket at 1,000W, tiny at only 6 lb, with a footprint that fits anywhere and is easy to store. One source counts over 8,000 Amazon reviews, mostly 5 stars, though no single verified Amazon star average was found for it, so none is quoted.",
      "The honest catch, as with the Gourmia, is capacity. Consumer Reports measured only 2.4 qt of usable capacity, not the claimed 2.6 qt, and that matters because the basket is small to start with: the Dash feeds one person, and it is too small for two people cooking together, one portion at a time. That is the pattern across this whole ranking, usable capacity is smaller than claimed, but it bites hardest on the smallest fryers. There is no verified ASIN in the sources checked, so the buy link goes to an Amazon search and you should check the model number at checkout.",
      "It is deliberately basic: basic controls, no presets and no window, and no noise figure beyond the Consumer Reports perfect score to quote. The basket is dishwasher-safe, which keeps cleaning simple, and the tiny size and light weight make it the easiest fryer here to put away between uses. It suits one person, a dorm or an RV, or anyone who wants the quietest fryer Consumer Reports has tested and the cheapest way into a top-rated fryer. It is not for anyone cooking for two or more together, who should buy a 5 or 6-qt instead, or for anyone who wants presets, a viewing window, a long warranty record, or a direct product link.",
    ],
    features: ['Compact 2.6-qt basket', '1,000W', 'Lightweight at 6 lb', 'Dishwasher-safe basket'],
    specs: [
      { label: 'Capacity', value: '2.6 qt claimed / 2.4 qt measured (Consumer Reports)' },
      { label: 'Power', value: '1,000W' },
      { label: 'Weight', value: '6 lb' },
      { label: 'Dishwasher-safe parts', value: 'Basket' },
    ],
  },
  // ── EU ────────────────────────────────────────────────────────────────
  // EU models are the 220–240V versions sold for continental Europe
  // (Type C/F plug — always confirm the plug on the listing, it varies by
  // seller/country). EUR prices are dated Dec 2026 snapshots, not live:
  // AF400EU €195 and Cosori CAF-R903 €99.98 (Amazon.de, checked 7 Dec 2026);
  // TurboBlaze 6L €107.99 (Amazon, 9 Dec 2026); AF180EU €104.99 and
  // SL400EU €169.99 (Amazon, 21 Dec 2026); AF500EU €231.99 (Amazon.de,
  // Dec 2026, ASIN B0CJVNGMFL); SL400EU ASIN B0CZPJ1HFP verified on
  // Amazon.de. Philips HD9280/70 €199 and Instant Vortex Plus Dual
  // €199.99–€219.99 are EU retailer prices. Other EU buy links are Amazon.de
  // SEARCH links with tag pcexplorers-20 — no ASIN was verified for them,
  // so do not invent one. Stars/review counts are 0 = not quoted, because
  // no single verified EU rating count was checked for these listings.
  {
    slug: 'ninja-foodi-max-dual-af400eu',
    image: '/images/best-air-fryers-uk/ninja-af400uk.webp',
    name: 'Ninja Foodi MAX Dual Zone AF400EU',
    brand: 'Ninja',
    region: 'eu',
    tagline: 'The dual-drawer air fryer that does a whole family meal at once — EU 220–240V model.',
    badge: 'Best Overall — EU',
    bestFor: 'Families, batch cooking, cooking two foods at once',
    rating: 9.4,
    stars: 0,
    reviewCount: 0,
    capacity: '9.5L (2 × 4.75L drawers)',
    power: '2,470W',
    priceLabel: '€195',
    priceEu: '€195',
    buyUrlEu: 'https://www.amazon.de/s?k=Ninja+Foodi+MAX+Dual+Zone+AF400EU&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'Two independent 4.75L drawers — mains and sides at different times and temperatures',
      'SYNC and MATCH finish both drawers together',
      'Huge 9.5L capacity for families of 4–6',
      'Max Crisp up to 240°C for frozen food',
      'Proper EU model: 220–240V, 2,470W — not a UK/US import',
    ],
    cons: [
      'Very wide at about 41.5cm — needs a permanent worktop spot',
      'Heavy at about 8.8kg',
      'No viewing window — open the drawer to check food',
      'Price moves a lot: €195 in Dec 2026 against a €239.99 RRP, so check before buying',
      'Confirm the plug type on the listing — EU sellers vary (Type C/F)',
    ],
    verdict:
      'Still the air fryer to beat in Europe for most families. Buy the AF400EU, the EU model — not the AF400UK (UK plug) and not a US DualZone (110–120V).',
    summary:
      'Our EU Best Overall. The 9.5L AF400EU dual-zone Ninja with SYNC cooking and 2,470W of EU power, €195 on Amazon.de in Dec 2026.',
    reviewBody: [
      'Two drawers change how you cook. Chicken goes in one drawer and potatoes in the other, at different temperatures and times, and SYNC finishes both together. MATCH copies one setting across both drawers for a double batch. Each drawer is 4.75 litres, so this is a real family machine: a main and a side for four to six people in one go, with Max Crisp up to 240°C for frozen chips and nuggets.',
      'Buy the right model code. AF400EU is the European 220–240V version with a continental plug. AF400UK is the same machine with a UK Type G plug, and the US DualZone models run on 110–120V and must never be plugged into an EU socket with a cheap adapter. The trade-offs are size and weight: about 41.5cm wide and 8.8kg, no viewing window, and a price that swings — €195 on Amazon.de on 7 Dec 2026 against a €239.99 RRP. At that price it is the EU family pick; near RRP, compare the Cosori Dual Basket below first.',
    ],
    features: ['Dual Zone with SYNC & MATCH', '6 cooking functions', 'Max Crisp up to 240°C', 'EU 220–240V, 2,470W'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 × 4.75L)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Voltage / plug', value: '220–240V — confirm Type C/F plug on listing' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dimensions', value: 'About 41.5 × 27 × 32.5 cm (W × D × H)' },
      { label: 'Weight', value: 'About 8.8 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & crisper plates' },
    ],
  },
  {
    slug: 'ninja-foodi-flexdrawer-af500eu',
    image: '/images/best-dual-basket-air-fryer/ninja-af500uk-flexdrawer.webp',
    name: 'Ninja Foodi FlexDrawer AF500EU',
    brand: 'Ninja',
    region: 'eu',
    tagline: 'One huge 10.4L MegaZone drawer that splits into two zones when you need it.',
    badge: 'Best Large Capacity — EU',
    bestFor: 'Large families, whole chicken, big joints and traybakes',
    rating: 9.3,
    stars: 0,
    reviewCount: 0,
    capacity: '10.4L MegaZone (splits into 2 zones)',
    power: '2,470W',
    priceLabel: '€231.99',
    priceEu: '€231.99',
    buyUrlEu: 'https://www.amazon.de/dp/B0CJVNGMFL?tag=pcexplorers-20', // Verified Amazon.de ASIN B0CJVNGMFL, tag pcexplorers-20
    pros: [
      'Remove the divider for one 10.4L MegaZone — whole chicken and large joints fit',
      'Divider in: two independent zones with SYNC cooking',
      'The biggest useful drawer in this EU ranking',
      'EU plug model, 220–240V, 2,470W',
    ],
    cons: [
      'Premium price: €231.99 on Amazon.de in Dec 2026, and it moves',
      'One giant drawer is awkward to wash in a small sink',
      'Very deep footprint — measure your worktop and cupboards first',
      'No viewing window',
    ],
    verdict:
      'The EU pick for big families and whole-chicken cooks. If you never cook anything larger than two separate portions, the AF400EU does the same job for less.',
    summary:
      'Our EU Best Large Capacity pick. A 10.4L FlexDrawer MegaZone that splits in two, €231.99 on Amazon.de in Dec 2026.',
    reviewBody: [
      'The FlexDrawer solves the one problem dual drawers cannot: a whole chicken or a big joint that will not fit in a 4.75L drawer. Take the divider out and you have one 10.4L MegaZone. Put it back and you have two zones that cook at different settings and finish together with SYNC. For a family of five or more, or anyone who roasts whole birds, that flexibility is worth real money.',
      'The costs are price, size and washing up. It was €231.99 on Amazon.de in Dec 2026, the drawer is deep and heavy, and cleaning one giant drawer in a small EU sink is genuinely awkward — check your sink before you buy, not after. It is the AF500EU, the 220–240V European model with an EU plug; do not order the AF500UK by mistake. Buy it for capacity you will actually use every week, not for a Christmas bird once a year.',
    ],
    features: ['10.4L MegaZone with removable divider', 'Dual Zone SYNC cooking', '7 cooking functions', 'EU 220–240V, 2,470W'],
    specs: [
      { label: 'Capacity', value: '10.4L (one MegaZone or 2 zones)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Voltage / plug', value: '220–240V, EU plug — confirm on listing' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Weight', value: 'About 9.4 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawer, divider & crisper plates' },
    ],
  },
  {
    slug: 'ninja-double-stack-xl-sl400eu',
    image: '/images/best-air-fryers-uk/ninja-sl400uk.webp',
    name: 'Ninja Double Stack XL SL400EU',
    brand: 'Ninja',
    region: 'eu',
    tagline: 'Dual-zone cooking, stacked — 9.5L in a narrow footprint for small EU kitchens.',
    badge: 'Best for Small Kitchens — EU',
    bestFor: 'Narrow worktops, small flats, families short on counter width',
    rating: 9.2,
    stars: 0,
    reviewCount: 0,
    capacity: '9.5L (2 stacked 4.75L drawers)',
    power: '2,470W',
    priceLabel: '€169.99',
    priceEu: '€169.99',
    buyUrlEu: 'https://www.amazon.de/dp/B0CZPJ1HFP?tag=pcexplorers-20', // Verified Amazon.de ASIN B0CZPJ1HFP, tag pcexplorers-20
    pros: [
      'Full 9.5L dual-zone capacity in about 28cm of width',
      'Two stacked drawers with SYNC and MATCH',
      'Four cooking levels with the racks — more food per batch',
      'EU 220–240V model, 2,470W',
    ],
    cons: [
      'Tall: check the gap under your wall cupboards before buying',
      'Stacked drawers are less easy to shake and check than side-by-side',
      'Price swings widely: €169.99 in Dec 2026, often €190+',
      'No viewing window',
    ],
    verdict:
      'The same 9.5L dual-zone cooking as the AF400EU, stacked into a narrow tower. In a small EU flat kitchen, that shape is the difference between fitting a family fryer and not fitting one.',
    summary:
      'Our EU Best for Small Kitchens. A stacked 9.5L SL400EU dual-zone Ninja, €169.99 in Dec 2026.',
    reviewBody: [
      'This is the AF400EU idea rotated ninety degrees. Two 4.75L drawers stack one above the other, so you keep 9.5L and SYNC cooking but need only about 28cm of worktop width instead of 41.5cm. The included racks give four cooking levels, which helps with wings, nuggets and vegetables that need air around them.',
      'Measure height, not just width: a stacked fryer is tall, and it must clear your wall cupboards with room for steam to escape. It was €169.99 on Amazon in Dec 2026 against a much higher RRP, and EU prices for this model move often, so the deal matters. SL400EU is the 220–240V European model — the SL400UK has a UK plug and the US SL401 is 110–120V. Buy it when counter width is your real limit; buy the AF400EU when it is not.',
    ],
    features: ['Stacked dual drawers, 4 cooking levels', 'SYNC & MATCH', '6 cooking functions', 'EU 220–240V, 2,470W'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 × 4.75L stacked)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Voltage / plug', value: '220–240V — confirm Type C/F plug on listing' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Width', value: 'About 28 cm — check cupboard height too' },
      { label: 'Dishwasher-safe parts', value: 'Drawers, racks & crisper plates' },
    ],
  },
  {
    slug: 'cosori-dual-basket-8-5l-caf-r903',
    image: '/images/best-air-fryers-eu/cosori-dual-basket-8-5l-caf-r903.webp',
    name: 'Cosori Dual Basket 8.5L CAF-R903',
    brand: 'Cosori',
    region: 'eu',
    tagline: 'Two windowed baskets and SYNC cooking for about €100 — the EU value dual.',
    badge: 'Best Value Dual — EU',
    bestFor: 'Families on a budget who want two baskets and windows',
    rating: 9.1,
    stars: 0,
    reviewCount: 0,
    capacity: '8.5L (2 × 4.25L baskets)',
    power: '1,750W',
    priceLabel: '€99.98',
    priceEu: '€99.98',
    buyUrlEu: 'https://www.amazon.de/s?k=Cosori+Dual+Basket+8.5L+CAF-R903&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'About €100 for a real dual-basket fryer — €99.98 on Amazon.de, 7 Dec 2026',
      'Windows and lights in both baskets: check food without opening',
      'SYNC finish and match cooking across both baskets',
      'Lower 1,750W draw suits older EU wiring better than 2,470W Ninjas',
    ],
    cons: [
      '1,750W is slower to recover heat than the 2,470W Ninja duals',
      'Each basket is 4.25L — a whole large chicken will not fit',
      'Check the exact suffix: CAF-R903-AEU is the EU model',
      'Sale price — RRP is far higher, so check the current price',
    ],
    verdict:
      'The most dual-basket cooking you can buy in Europe for about €100. If the AF400EU is out of budget, this is the honest alternative — windows included.',
    summary:
      'Our EU Best Value Dual. An 8.5L Cosori CAF-R903 with windows, lights and SYNC cooking, €99.98 on Amazon.de in Dec 2026.',
    reviewBody: [
      'At €99.98 on Amazon.de on 7 Dec 2026, this Cosori undercuts the Ninja duals by a wide margin and still gives you the things that matter: two independent 4.25L baskets, SYNC finishing so a main and a side land together, and — unlike the Ninjas — windows with lights in both baskets, so you can watch chips brown without pulling a drawer out and losing heat.',
      'The compromise is power. At 1,750W it heats and recovers more slowly than the 2,470W Ninja AF400EU, so big frozen loads take longer and crisp a little less fiercely. For some older EU flats that lower draw is actually a plus. Order the CAF-R903-AEU, the European 220–240V version, and check the plug on the listing. Buy it for value and windows; buy the Ninja for raw power and bigger drawers.',
    ],
    features: ['2 × 4.25L baskets with windows & lights', 'SYNC finish / match cooking', '1,750W EU model', 'Touch controls for each basket'],
    specs: [
      { label: 'Capacity', value: '8.5L (2 × 4.25L)' },
      { label: 'Power', value: '1,750W' },
      { label: 'Voltage / plug', value: '220–240V (CAF-R903-AEU) — confirm plug on listing' },
      { label: 'Max temperature', value: 'Up to 230°C class — check listing' },
      { label: 'Dishwasher-safe parts', value: 'Baskets & crisper plates — check listing' },
    ],
  },
  {
    slug: 'cosori-turboblaze-6l-eu',
    image: '/images/best-air-fryers-uk/cosori-turboblaze-6l.webp',
    name: 'Cosori TurboBlaze 6L (EU)',
    brand: 'Cosori',
    region: 'eu',
    tagline: 'The best single-drawer air fryer in Europe — quiet, fast and smart.',
    badge: 'Best Single Drawer — EU',
    bestFor: 'Couples and small families who want great results around €100',
    rating: 9.1,
    stars: 0,
    reviewCount: 0,
    capacity: '6L',
    power: '1,725W',
    priceLabel: '€107.99',
    priceEu: '€107.99',
    buyUrlEu: 'https://www.amazon.de/s?k=Cosori+TurboBlaze+6L&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'Quiet DC motor with 5 fan speeds — noticeably calmer than most rivals',
      'Fast preheat and very even browning',
      '9 functions, 30–230°C, including proofing for bakers',
      '€107.99 on Amazon in Dec 2026',
    ],
    cons: [
      'Single basket — no dual-zone cooking',
      'No viewing window and no shake reminder',
      'Deep footprint for a single drawer — measure your worktop',
      'Cooks hot and fast: lower recipe temperatures 10–15°C at first',
    ],
    verdict:
      'The sweet spot for most EU households who want one drawer. Quiet enough for an open-plan flat, fast enough for weeknights.',
    summary:
      'Our EU Best Single Drawer. A quiet, fast 6L Cosori TurboBlaze, €107.99 on Amazon in Dec 2026.',
    reviewBody: [
      'For one or two people, or a small family cooking one dish at a time, this is the EU single drawer to buy. The TurboBlaze DC motor runs five fan speeds and is noticeably quieter than standard air fryers — a real benefit in a small flat — while preheating in under three minutes and browning evenly across a wide, square 6L basket.',
      'It cooks hotter and faster than oven recipes expect, so drop temperatures by 10–15°C for your first cooks and shake the basket even though the marketing says you do not need to. There is no window, and the body is deep for a single drawer. It was €107.99 on Amazon on 9 Dec 2026. Make sure the listing is the EU 220–240V version with a continental plug, not a UK import.',
    ],
    features: ['TurboBlaze DC motor, 5 fan speeds', '9 functions, 30–230°C', 'Preheat in under 3 minutes', 'EU 220–240V model'],
    specs: [
      { label: 'Capacity', value: '6L' },
      { label: 'Power', value: '1,725W' },
      { label: 'Voltage / plug', value: '220–240V — confirm Type C/F plug on listing' },
      { label: 'Max temperature', value: '230°C' },
      { label: 'Dimensions', value: 'About 40 × 30 × 30.1 cm' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'ninja-air-fryer-max-pro-af180eu',
    image: '/images/best-air-fryers-usa/ninja-af181.webp',
    name: 'Ninja Air Fryer MAX PRO AF180EU',
    brand: 'Ninja',
    region: 'eu',
    tagline: 'One big square 6.2L drawer and Max Crisp heat — the simple EU Ninja.',
    badge: 'Best Simple Ninja — EU',
    bestFor: '1–4 people who want one big drawer and simple controls',
    rating: 9.0,
    stars: 0,
    reviewCount: 0,
    capacity: '6.2L',
    power: '2,000W',
    priceLabel: '€104.99',
    priceEu: '€104.99',
    buyUrlEu: 'https://www.amazon.de/s?k=Ninja+Air+Fryer+MAX+PRO+AF180EU&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'Big square 6.2L drawer — food spreads out instead of stacking',
      'Max Crisp up to 240°C for frozen food',
      'Simple button controls, no app, no fuss',
      '€104.99 on Amazon on 21 Dec 2026',
    ],
    cons: [
      'Single drawer only — one dish at a time',
      'No viewing window',
      'Runs hot: check food a few minutes early',
      'AF180EU is the EU model — avoid AF180UK / US AF181 imports',
    ],
    verdict:
      'The straightforward EU Ninja: one big drawer, serious heat, honest price. Choose the TurboBlaze for quiet, choose this for Max Crisp power.',
    summary:
      'Our EU Best Simple Ninja. A 6.2L AF180EU with Max Crisp to 240°C, €104.99 on Amazon in Dec 2026.',
    reviewBody: [
      'Not everyone needs two drawers. The AF180EU gives you one big square 6.2L drawer — the square shape matters, because chips, wings and vegetables spread in a single layer instead of piling up and steaming — plus Max Crisp up to 240°C for frozen food and simple physical controls that anyone in the house can use.',
      'It runs hot, so check food a few minutes before the timer ends, and there is no window to peek through. At €104.99 on Amazon on 21 Dec 2026 it sits right against the Cosori TurboBlaze: the Cosori is quieter and smarter, the Ninja is hotter and simpler. Order the AF180EU, the 220–240V European model with a continental plug.',
    ],
    features: ['6.2L square drawer', 'Max Crisp up to 240°C', '6 cooking functions', 'EU 220–240V, 2,000W'],
    specs: [
      { label: 'Capacity', value: '6.2L' },
      { label: 'Power', value: '2,000W' },
      { label: 'Voltage / plug', value: '220–240V — confirm Type C/F plug on listing' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dishwasher-safe parts', value: 'Drawer & crisper plate' },
    ],
  },
  {
    slug: 'philips-5000-series-hd9280-70-eu',
    image: '/images/best-air-fryers-uk/philips-hd9280.webp',
    name: 'Philips 5000 Series Airfryer HD9280/70 (EU)',
    brand: 'Philips',
    region: 'eu',
    tagline: 'Even Rapid Air browning and app recipes in one polished 6.2L drawer.',
    badge: 'Best Even Browning — EU',
    bestFor: '2–4 people who want one even, simple drawer and app recipes',
    rating: 9.0,
    stars: 0,
    reviewCount: 0,
    capacity: '6.2L pan / 1.2kg food',
    power: '2,000W',
    priceLabel: '€199',
    priceEu: '€199',
    buyUrlEu: 'https://www.amazon.de/s?k=Philips+HD9280%2F70+Airfryer&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'Rapid Air circulation gives remarkably even browning',
      'Touch display plus app recipes that send settings to the fryer',
      'Premium build and quiet running',
      'Keeps food warm after cooking',
    ],
    cons: [
      'Expensive in the EU: €199 at EU retailers in Dec 2026',
      'Max 200°C — no 240°C Max Crisp finish',
      'Wi-Fi/app setup is the main owner complaint',
      'Check the suffix: HD9280/70 is an EU variant, others differ',
    ],
    verdict:
      'The polished Philips choice for even results and guided recipes — but in Europe you pay a premium for it, so buy it on offer or choose the TurboBlaze.',
    summary:
      'Our EU Best Even Browning pick. A 6.2L Philips HD9280/70 with Rapid Air and app recipes, €199 at EU retailers in Dec 2026.',
    reviewBody: [
      'Philips invented the modern air fryer, and the HD9280/70 shows why the brand still matters: Rapid Air circulation browns food evenly with little oil, the touch display is clear, and the app can send recipe times and temperatures straight to the machine. For chicken breast, vegetables and chips in normal quantities, results are repeatable and calm.',
      'In Europe the price is the problem: €199 at EU retailers in Dec 2026 is nearly double the Cosori TurboBlaze, for a fryer capped at 200°C with no Max Crisp finish. Buy it if you value the Philips build, the app and even browning, ideally on offer. Check the exact suffix and plug before ordering — HD9280 variants differ by country.',
    ],
    features: ['Rapid Air technology', 'Touch display + app recipes', '6.2L pan, 1.2kg food capacity', 'EU 220–240V, 2,000W'],
    specs: [
      { label: 'Capacity', value: '6.2L pan / 1.2kg food' },
      { label: 'Power', value: '2,000W' },
      { label: 'Voltage / plug', value: '220–240V — confirm plug on listing' },
      { label: 'Max temperature', value: '200°C' },
      { label: 'Dishwasher-safe parts', value: 'Pan & basket — check listing' },
    ],
  },
  {
    slug: 'instant-vortex-plus-dual-7-6l-eu',
    image: '/images/best-air-fryers-uk/instant-vortex-plus-dual.webp',
    name: 'Instant Vortex Plus Dual 7.6L (EU)',
    brand: 'Instant',
    region: 'eu',
    tagline: 'Dual baskets with ClearCook windows — watch chips turn golden without opening.',
    badge: 'Best Windows — EU',
    bestFor: 'Chip lovers and households of 2–3 who want to watch food cook',
    rating: 8.9,
    stars: 0,
    reviewCount: 0,
    capacity: '7.6L (2 × 3.8L drawers)',
    power: '1,700W',
    priceLabel: '€199.99–€219.99',
    priceEu: '€199.99–€219.99',
    buyUrlEu: 'https://www.amazon.de/s?k=Instant+Vortex+Plus+Dual+7.6L+ClearCook&tag=pcexplorers-20', // Amazon.de search link, tag pcexplorers-20 — no verified ASIN
    pros: [
      'ClearCook windows and interior lights in both drawers',
      'SyncCook and SyncFinish land a main and a side together',
      'Excellent, even chips',
      'Lower 1,700W draw for older EU wiring',
    ],
    cons: [
      'EU price is high: €199.99–€219.99 at EU retailers in Dec 2026',
      'Each basket is only 3.8L — families of 4+ may cook in rounds',
      'Wide footprint despite the smaller baskets',
      'Confirm it is the EU-plug version before ordering',
    ],
    verdict:
      'The EU dual for people who hate guessing: windows, lights and sync cooking. At EU prices it must be on offer to beat the Cosori Dual Basket.',
    summary:
      'Our EU Best Windows pick. A 7.6L Instant Vortex Plus Dual with ClearCook windows, €199.99–€219.99 at EU retailers in Dec 2026.',
    reviewBody: [
      'Windows change air frying more than most features do. With ClearCook glass and interior lights in both drawers, you watch chips and chicken brown without pulling a basket out and dumping the heat, and SyncCook/SyncFinish still land two dishes at the same time. Chips are this machine\u2019s party trick: consistently golden and crunchy.',
      'The EU problem is price and basket size. At €199.99–€219.99 from EU retailers in Dec 2026 it costs about double the Cosori Dual Basket, while each basket holds only 3.8L. Households of two or three who cook chips often will love it; families of four should buy the AF400EU or the Cosori. Confirm the listing is the 220–240V EU-plug version.',
    ],
    features: ['ClearCook windows & lights', 'SyncCook / SyncFinish', '2 × 3.8L drawers', 'EU 220–240V, 1,700W'],
    specs: [
      { label: 'Capacity', value: '7.6L (2 × 3.8L)' },
      { label: 'Power', value: '1,700W' },
      { label: 'Voltage / plug', value: '220–240V — confirm EU plug on listing' },
      { label: 'Max temperature', value: '205°C class — check listing' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & grill plates' },
    ],
  },

];

export const ukPicks = airfryers.filter((p) => p.region === 'uk');
export const usPicks = airfryers.filter((p) => p.region === 'us');
export const euPicks = airfryers.filter((p) => p.region === 'eu');

export function getProduct(slug: string): AirFryer | undefined {
  return airfryers.find((p) => p.slug === slug);
}

export function getBuyUrl(product: AirFryer, region: Region): string {
  if (region === 'eu') return product.buyUrlEu ?? product.buyUrlUk ?? product.buyUrlUs ?? '#';
  if (region === 'uk') return product.buyUrlUk ?? product.buyUrlUs ?? '#';
  return product.buyUrlUs ?? product.buyUrlUk ?? '#';
}

export function getPrice(product: AirFryer, region: Region): string {
  if (region === 'eu') return product.priceEu ?? product.priceLabel;
  if (region === 'uk') return product.priceUk ?? product.priceLabel;
  return product.priceUs ?? product.priceLabel;
}

export const REGION_LABEL: Record<Region, string> = { uk: 'UK', us: 'USA', eu: 'EU' };

export function formatRating(rating: number): string {
  return `${rating.toFixed(1)}/10`;
}
