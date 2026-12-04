// AirFryersBuy.com — product data
// Prices checked Dec 2026, ranked for 2027. Prices change — always check the
// current price on the retailer's site before buying.
// UK BUY LINKS: 4 are real Amazon Associates links (tag pcexplorers-20):
// AF400UK, SL400UK, Cosori TurboBlaze 6L, Instant Vortex Plus Dual.
// 3 of the 7 headline UK links are STILL Amazon search links, marked
// AFFILIATE_LINK_TO_REPLACE, because the Associates links given for them
// were the WRONG MODELS (the Cosori 5.5L budget alternative is also still
// a search link — no Associates link was given for it):
// - Philips HD9280: link B0G71X3RRQ is Megabasket Steam NA565/92, not HD9280
// - Ninja AF160UK: link B0CZXPLXBK is Air Fryer MAX PRO AF180UKCP, not AF160UK
// - Tower T17102: link B0FBX24Q55 is T17200 Elite Flexi-Drawer, not T17102
// Do NOT invent fake amazon.co.uk/dp/ or amazon.com/dp/ product IDs.

export type Region = 'uk' | 'us';

export interface AirFryer {
  slug: string;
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
  /** AFFILIATE_LINK_TO_REPLACE — Amazon search link, not a direct product link */
  buyUrlUk?: string;
  buyUrlUs?: string;
  pros: string[];
  cons: string[];
  verdict: string;
  summary: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export const PRICE_NOTE = 'Prices checked Dec 2026, ranked for 2027 — check current price on Amazon. Prices are Nov/Dec 2026 snapshots, not live checkout prices.';

export const airfryers: AirFryer[] = [
  // ── UK ────────────────────────────────────────────────────────────────
  {
    slug: 'ninja-foodi-max-dual-af400uk',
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
    rating: 8.6,
    stars: 4.7,
    reviewCount: 17400,
    capacity: '5.5L',
    power: '1,700W',
    priceLabel: '£79.98',
    priceUk: '£79.98',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Cosori+5.5L+CP158', // AFFILIATE_LINK_TO_REPLACE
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
    // WRONG MODEL — user link B0G71X3RRQ is Philips 5000 Series Megabasket with Steam NA565/92 (9.5L, 2750W, £259.99), NOT HD9280 (6.2L, 2000W, £130-150) — do not use, get correct HD9280 ASIN.
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Philips+5000+Series+Airfryer+HD9280', // AFFILIATE_LINK_TO_REPLACE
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
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Ninja+Air+Fryer+AF160UK', // AFFILIATE_LINK_TO_REPLACE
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
    // WRONG MODEL — user link B0FBX24Q55 is Tower T17200 Elite Flexi-Drawer (11L, 1700W, £119.99 list), NOT T17102 Vortx Vizion oven-style (11L, 2400W) — do not use, get correct T17102 ASIN.
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Tower+T17102+Vortx+11L', // AFFILIATE_LINK_TO_REPLACE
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
    buyUrlUs: 'https://www.amazon.com/s?k=Cosori+TurboBlaze+6-Qt', // AFFILIATE_LINK_TO_REPLACE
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
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+XL+AF181', // AFFILIATE_LINK_TO_REPLACE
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
    priceLabel: '$79.99',
    priceUs: '$79.99',
    buyUrlUs: 'https://www.amazon.com/s?k=Instant+Vortex+Plus+6-Qt+ClearCook', // AFFILIATE_LINK_TO_REPLACE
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
    // Ninja publishes no wattage for the DZ901 — do not invent one.
    power: 'Not published by Ninja',
    priceLabel: '$139.99',
    priceUs: '$139.99',
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+DualZone+DZ901', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Two 5-qt baskets — cook two different foods at once',
      'Smart Finish syncs both baskets to finish together',
      'Match Cook copies settings across both zones',
      'Each 5-qt basket is genuinely usable — bigger than the old DZ201’s 4-qt baskets',
      '12.6 in tall — fits under cabinets where the DoubleStack (17.72 in) does not',
    ],
    cons: [
      'New model, thin evidence: only 29 Amazon ratings and NO independent lab test of the DZ901 itself',
      'Ninja publishes no wattage or max temperature for the DZ901',
      '10 qt is a headline total — neither basket holds a 10-qt batch',
      'Takes up a lot of counter space — 16.93 in wide, 19.4 lb',
      'Two baskets + two plates = double the washing; 1-year warranty',
      'No thermometer (DZ550/DZ950 have one), no window, no app',
    ],
    verdict:
      'The best dual-basket air fryer in the US by design. The DZ901 is the American equivalent of the UK AF400UK — same brilliant Sync cooking, bigger total capacity, and the most flexible family air fryer we ranked — but go in knowing the evidence is thin: no lab test yet, only 29 Amazon ratings.',
    summary:
      'Our USA Best Dual Basket pick. A 10-qt Ninja DualZone with Smart Finish — cook two foods at once and finish together. New model: only 29 Amazon ratings, no lab test yet.',
    features: ['DualZone with Smart Finish', 'Match Cook', '6 functions per basket', '10-qt total capacity'],
    specs: [
      { label: 'Capacity', value: '10 qt (2 × 5 qt)' },
      { label: 'Power', value: 'Not published by Ninja' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Reheat, Dehydrate, Max Crisp (per DZ lineage — verify against Ninja’s DZ901 page)' },
      { label: 'Max temperature', value: 'Not published by Ninja' },
      { label: 'Dimensions', value: '16.93 × 14.57 × 12.6 in' },
      { label: 'Weight', value: '19.4 lb' },
      { label: 'Dishwasher-safe parts', value: 'Crisper plates (nonstick)' },
    ],
  },
  {
    slug: 'ninja-crispi-fn101',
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
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+Crispi+FN101', // AFFILIATE_LINK_TO_REPLACE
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
    buyUrlUs: 'https://www.amazon.com/s?k=Breville+Smart+Oven+Air+Fryer+Pro', // AFFILIATE_LINK_TO_REPLACE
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
];

export const ukPicks = airfryers.filter((p) => p.region === 'uk');
export const usPicks = airfryers.filter((p) => p.region === 'us');

export function getProduct(slug: string): AirFryer | undefined {
  return airfryers.find((p) => p.slug === slug);
}

export function getBuyUrl(product: AirFryer, region: Region): string {
  if (region === 'uk') return product.buyUrlUk ?? product.buyUrlUs ?? '#';
  return product.buyUrlUs ?? product.buyUrlUk ?? '#';
}

export function getPrice(product: AirFryer, region: Region): string {
  if (region === 'uk') return product.priceUk ?? product.priceLabel;
  return product.priceUs ?? product.priceLabel;
}

export function formatRating(rating: number): string {
  return `${rating.toFixed(1)}/10`;
}
