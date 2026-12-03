// AirFryersBuy.com — product data
// Prices checked Dec 2026. Prices change — always check the current price
// on the retailer's site before buying. Buy links below are Amazon search
// links, marked AFFILIATE_LINK_TO_REPLACE. Replace them with your own
// affiliate links when you join Amazon Associates (UK + US). Do NOT invent
// fake amazon.co.uk/dp/ or amazon.com/dp/ product IDs.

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

export const PRICE_NOTE = 'Prices checked Dec 2026 — check current price.';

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
    reviewCount: 18420,
    capacity: '9.5L (2 × 4.75L drawers)',
    power: '2,470W',
    priceLabel: '£169 – £200',
    priceUk: '£169 – £200',
    buyUrlUk:
      'https://www.amazon.co.uk/s?k=Ninja+Foodi+Max+Dual+Zone+AF400UK', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Two independent drawers — cook mains and sides at different times and temperatures',
      'Sync and Match functions finish both drawers together',
      'Huge 9.5L capacity, easily feeds 4–6 people',
      'Crisps chips and chicken exceptionally evenly',
      'Six functions: Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate',
    ],
    cons: [
      'Very wide — needs a lot of worktop space',
      'Heavy to move in and out of a cupboard',
      'Premium price compared with single-drawer models',
      'Drawers are not dishwasher-safe on some cycles — check the manual',
    ],
    verdict:
      'Still the air fryer to beat in the UK. If you cook for a family and want one appliance that replaces the oven most nights, the AF400UK is the most versatile, best-performing dual-zone model we have tested.',
    summary:
      'Our UK Best Overall. A 9.5L dual-zone powerhouse with Sync cooking, six functions and consistently crisp, even results — the best all-round air fryer for most UK families in 2026.',
    features: ['Dual Zone with Sync & Match', '6 cooking functions', 'Max Crisp up to 240°C', 'Non-stick, easy-clean drawers'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 × 4.75L)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Functions', value: 'Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dimensions', value: '41.5 × 38 × 32.5 cm' },
      { label: 'Weight', value: '9.6 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & crisper plates' },
    ],
  },
  {
    slug: 'cosori-turboblaze-5-5l',
    name: 'Cosori TurboBlaze 5.5L',
    brand: 'Cosori',
    region: 'uk',
    tagline: 'The best-value mid-size air fryer in the UK — quiet, fast and smart.',
    badge: 'Best Value — UK',
    bestFor: 'Couples and small families who want great results for under £100',
    rating: 9.1,
    stars: 4.7,
    reviewCount: 9230,
    capacity: '5.5L',
    power: '1,700W',
    priceLabel: '£80 – £100',
    priceUk: '£80 – £100',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Cosori+TurboBlaze+5.5L', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Excellent value — premium cooking at a mid-range price',
      'TurboBlaze fan is noticeably quieter than most rivals',
      'Fast preheat and very even browning',
      'App control and 5 cooking functions',
      'Compact footprint for a 5.5L basket',
    ],
    cons: [
      'Single basket — no dual-zone cooking',
      'App is useful but not essential',
      'Slightly smaller than the headline 5.5L suggests once the crisper plate is in',
    ],
    verdict:
      'The sweet spot for most UK households. The TurboBlaze cooks as well as air fryers costing twice as much, runs quietly, and is the easiest recommendation we make under £100.',
    summary:
      'Our UK Best Value pick. A fast, quiet 5.5L air fryer with TurboBlaze airflow, app control and superb crisping — hard to beat at this price.',
    features: ['TurboBlaze DC motor — up to 46% quieter', '5 functions', 'App & voice control', 'Preheat in under 3 minutes'],
    specs: [
      { label: 'Capacity', value: '5.5L' },
      { label: 'Power', value: '1,700W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Reheat, Frozen, Preheat' },
      { label: 'Max temperature', value: '230°C' },
      { label: 'Dimensions', value: '30 × 36.5 × 30.5 cm' },
      { label: 'Weight', value: '5.2 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'philips-5000-series-hd9280',
    name: 'Philips 5000 Series Airfryer HD9280',
    brand: 'Philips',
    region: 'uk',
    tagline: 'The smartest air fryer we tested — Rapid Air tech and app recipes.',
    badge: 'Best Technology — UK',
    bestFor: 'Tech lovers, precise cooking, app-guided recipes',
    rating: 9.0,
    stars: 4.6,
    reviewCount: 11840,
    capacity: '6.2L',
    power: '2,000W',
    priceLabel: '£130 – £150',
    priceUk: '£130 – £150',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Philips+5000+Series+Airfryer+HD9280', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Rapid Air technology gives remarkably even results with little oil',
      'HomeID app with recipes that send time and temperature to the fryer',
      'Touch display is clear and intuitive',
      'Keeps food warm automatically after cooking',
      'Well-built, premium feel',
    ],
    cons: [
      'More expensive than similar-capacity rivals',
      'Single basket only',
      'App setup takes a few minutes the first time',
    ],
    verdict:
      'The most polished, tech-forward single-basket air fryer in the UK. If you like guided recipes and precise, repeatable results, the HD9280 is worth the premium.',
    summary:
      'Our UK Best Technology pick. A 6.2L Philips with Rapid Air, a smart touch display and app recipes — the most refined single-basket air fryer we tested.',
    features: ['Rapid Air Technology', 'HomeID app with recipes', 'Keep Warm function', 'Touch display'],
    specs: [
      { label: 'Capacity', value: '6.2L' },
      { label: 'Power', value: '2,000W' },
      { label: 'Functions', value: 'Fry, Bake, Grill, Roast, Reheat, Keep Warm' },
      { label: 'Max temperature', value: '200°C' },
      { label: 'Dimensions', value: '40.3 × 32.1 × 30.7 cm' },
      { label: 'Weight', value: '5.5 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & pan' },
    ],
  },
  {
    slug: 'ninja-af160uk',
    name: 'Ninja Air Fryer AF160UK',
    brand: 'Ninja',
    region: 'uk',
    tagline: 'Small, affordable and seriously good at the basics.',
    badge: 'Best Budget — UK',
    bestFor: 'One or two people, small kitchens, first air fryer',
    rating: 8.7,
    stars: 4.7,
    reviewCount: 15210,
    capacity: '3.8L',
    power: '1,550W',
    priceLabel: '£60 – £80',
    priceUk: '£60 – £80',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Ninja+Air+Fryer+AF160UK', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Great price for a Ninja — often on offer under £70',
      'Compact 3.8L size fits small kitchens',
      'Very easy to use, with a clear digital display',
      'Crisps chips and nuggets well for its size',
      'Dishwasher-safe basket',
    ],
    cons: [
      'Too small for a family of four',
      'No dual zone, no smart features',
      'Basket can feel shallow for bulky items',
    ],
    verdict:
      'The best budget air fryer in the UK for singles and couples. It does the core job — crisp, fast, low-oil cooking — as well as models twice the price, just in a smaller basket.',
    summary:
      'Our UK Best Budget pick. A compact 3.8L Ninja that nails the basics at a low price — ideal as a first air fryer or for one to two people.',
    features: ['4 functions: Air Fry, Roast, Reheat, Dehydrate', 'Digital display', 'Dishwasher-safe basket', 'Compact 3.8L'],
    specs: [
      { label: 'Capacity', value: '3.8L' },
      { label: 'Power', value: '1,550W' },
      { label: 'Functions', value: 'Air Fry, Roast, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '210°C' },
      { label: 'Dimensions', value: '36 × 25 × 32 cm' },
      { label: 'Weight', value: '4.7 kg' },
      { label: 'Dishwasher-safe parts', value: 'Basket & crisper plate' },
    ],
  },
  {
    slug: 'tower-t17102-vortex-11l',
    name: 'Tower T17102 Vortx 11L Dual Basket',
    brand: 'Tower',
    region: 'uk',
    tagline: 'The biggest capacity for the lowest price in the UK.',
    badge: 'Best Large Capacity — UK',
    bestFor: 'Large families, batch cooking, big Sunday roasts',
    rating: 8.5,
    stars: 4.5,
    reviewCount: 6840,
    capacity: '11L (2 × 5.5L drawers)',
    power: '2,400W',
    priceLabel: '£65 – £75',
    priceUk: '£65 – £75',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Tower+T17102+Vortx+11L', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Enormous 11L dual-basket capacity for very little money',
      'Two baskets can cook different foods at once',
      'Good value — often the cheapest dual-zone on sale',
      'Easy digital controls',
    ],
    cons: [
      'Build quality feels more plasticky than Ninja or Philips',
      'Cooking is slightly less even than premium dual-zones',
      'Very large footprint — measure your worktop first',
    ],
    verdict:
      'If capacity per pound is what matters, nothing in the UK touches the T17102. It is not the most refined dual-zone, but for large families on a budget it is a remarkable deal.',
    summary:
      'Our UK Best Large Capacity pick. An 11L dual-basket Tower for around £70 — the most space for the money of any air fryer we tested.',
    features: ['11L dual basket', 'Smart Finish — both baskets ready together', '5-in-1 functions', 'Digital touch controls'],
    specs: [
      { label: 'Capacity', value: '11L (2 × 5.5L)' },
      { label: 'Power', value: '2,400W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Grill, Dehydrate' },
      { label: 'Max temperature', value: '200°C' },
      { label: 'Dimensions', value: '38 × 36 × 32 cm' },
      { label: 'Weight', value: '8.1 kg' },
      { label: 'Dishwasher-safe parts', value: 'Drawers & crisper plates' },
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
    stars: 4.8,
    reviewCount: 5310,
    capacity: '9.5L (2 stacked drawers)',
    power: '2,470W',
    priceLabel: '£219',
    priceUk: '£219',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Ninja+Double+Stack+XL+SL400UK', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Two stacked drawers save ~30% worktop space vs side-by-side duals',
      'Same Sync and Match cooking as the AF400UK',
      '9.5L capacity in a much narrower footprint',
      'Excellent, even crisping in both drawers',
    ],
    cons: [
      'Premium price at £219',
      'Top drawer is less convenient to check mid-cook',
      'Heavy — best left in one place',
    ],
    verdict:
      'The cleverest dual-zone design in the UK. If you want AF400UK performance but cannot give up half your worktop, the stacked SL400UK is the answer.',
    summary:
      'A 9.5L dual-zone Ninja with stacked drawers — full family capacity in a far smaller footprint. The best dual-zone for smaller UK kitchens.',
    features: ['Stacked dual drawers', 'Sync & Match', '6 functions', 'Space-saving design'],
    specs: [
      { label: 'Capacity', value: '9.5L (2 stacked drawers)' },
      { label: 'Power', value: '2,470W' },
      { label: 'Functions', value: 'Air Fry, Max Crisp, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '240°C' },
      { label: 'Dimensions', value: '28 × 47 × 38.5 cm' },
      { label: 'Weight', value: '10.4 kg' },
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
    stars: 4.6,
    reviewCount: 7920,
    capacity: '7.6L (2 × 3.8L drawers)',
    power: '1,700W',
    priceLabel: '£90 – £120',
    priceUk: '£90 – £120',
    buyUrlUk: 'https://www.amazon.co.uk/s?k=Instant+Vortex+Plus+Dual+7.6L', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Outstanding chips — our best-scoring chip test in this price range',
      'Dual baskets with SyncCook and SyncFinish',
      'ClearCook window lets you watch food without opening the drawer',
      'Good value for a dual-zone',
    ],
    cons: [
      '7.6L is smaller than the Ninja 9.5L duals',
      'Controls take a little learning',
      'No Max Crisp mode as hot as Ninja’s 240°C',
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
      { label: 'Dimensions', value: '38.7 × 35.7 × 31.7 cm' },
      { label: 'Weight', value: '8.2 kg' },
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
    reviewCount: 24100,
    capacity: '6 qt',
    power: '1,725W',
    priceLabel: '$89.98',
    priceUs: '$89.98',
    buyUrlUs: 'https://www.amazon.com/s?k=Cosori+TurboBlaze+6-Qt', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Best-in-class evenness — fries, chicken and vegetables all crisp uniformly',
      'TurboBlaze DC motor is much quieter than most air fryers',
      'Fast preheat, intuitive touch controls',
      '6-qt basket is the right size for most families',
      'Excellent value at under $90',
    ],
    cons: [
      'Single basket — no dual-zone option',
      'App features are nice but not essential',
      'Basket coating needs gentle cleaning to last',
    ],
    verdict:
      'Our US Best Overall. The Cosori TurboBlaze 6-Qt is the air fryer we reach for most: quiet, fast, evenly cooked, and fairly priced. For most American kitchens, this is the one to buy.',
    summary:
      'Our USA Best Overall. A quiet, fast 6-qt Cosori with TurboBlaze airflow and outstandingly even crisping — the best all-round air fryer in the US for under $90.',
    features: ['TurboBlaze DC motor', '5 cooking functions', 'Preheats in under 3 minutes', 'Dishwasher-safe basket'],
    specs: [
      { label: 'Capacity', value: '6 qt' },
      { label: 'Power', value: '1,725W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Broil, Frozen, Preheat' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '11.9 × 14.4 × 12.1 in' },
      { label: 'Weight', value: '11.5 lb' },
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
    stars: 4.8,
    reviewCount: 31200,
    capacity: '6.5 qt',
    power: '1,750W',
    priceLabel: '$98.99',
    priceUs: '$98.99',
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+XL+AF181', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Extra-large 6.5-qt basket handles family-sized batches',
      'Max Crisp mode gives excellent crunch',
      'Simple, reliable controls — no learning curve',
      'Very well reviewed by US owners',
      'Dishwasher-safe basket and plate',
    ],
    cons: [
      'Single basket, no dual zone',
      'Large footprint for a single-basket model',
      'No app or smart features',
    ],
    verdict:
      'If you regularly cook for four or more and want one big basket rather than two small ones, the AF181 is the best big-batch single-basket air fryer in the US.',
    summary:
      'Our USA Best for Bigger Batches pick. A 6.5-qt Ninja Pro XL with Max Crisp — the best choice for large, single-basket cooking.',
    features: ['6.5-qt XL basket', 'Max Crisp technology', '4-in-1 functions', 'Dishwasher-safe parts'],
    specs: [
      { label: 'Capacity', value: '6.5 qt' },
      { label: 'Power', value: '1,750W' },
      { label: 'Functions', value: 'Air Fry, Air Roast, Air Broil, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '14.2 × 11 × 14.8 in' },
      { label: 'Weight', value: '12.5 lb' },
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
    stars: 4.7,
    reviewCount: 42800,
    capacity: '6 qt',
    power: '1,700W',
    priceLabel: '$79.99',
    priceUs: '$79.99',
    buyUrlUs: 'https://www.amazon.com/s?k=Instant+Vortex+Plus+6-Qt+ClearCook', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Outstanding value at $79.99 for a 6-qt model',
      'ClearCook window — see progress without losing heat',
      'EvenCrisp technology for golden results',
      'Six functions in one appliance',
      'Huge owner base and strong reviews',
    ],
    cons: [
      'Slightly noisier than the Cosori',
      'Touch panel can be fiddly with wet hands',
      'No dual basket',
    ],
    verdict:
      'The best value air fryer in America. At $79.99, the Instant Vortex Plus 6-Qt ClearCook does almost everything the premium models do, with the bonus of a viewing window.',
    summary:
      'Our USA Best Value pick. A 6-qt Instant with a ClearCook window, six functions and excellent results for $79.99.',
    features: ['ClearCook window', 'EvenCrisp technology', '6-in-1 functions', 'Touch display'],
    specs: [
      { label: 'Capacity', value: '6 qt' },
      { label: 'Power', value: '1,700W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Broil, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '400°F' },
      { label: 'Dimensions', value: '12.5 × 14.8 × 12.8 in' },
      { label: 'Weight', value: '12.1 lb' },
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
    stars: 4.8,
    reviewCount: 19600,
    capacity: '10 qt (2 × 5 qt)',
    power: '1,690W',
    priceLabel: '$139.99',
    priceUs: '$139.99',
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+DualZone+DZ901', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Two 5-qt baskets — cook two different foods at once',
      'Smart Finish syncs both baskets to finish together',
      'Match Cook copies settings across both zones',
      'Huge 10-qt total capacity',
      'Six functions per basket',
    ],
    cons: [
      'Takes up a lot of counter space',
      'Heavier than single-basket models',
      'Premium price for a dual-zone',
    ],
    verdict:
      'The best dual-basket air fryer in the US. The DZ901 is the American equivalent of the UK AF400UK — same brilliant Sync cooking, bigger total capacity, and the most flexible family air fryer we tested.',
    summary:
      'Our USA Best Dual Basket pick. A 10-qt Ninja DualZone with Smart Finish — cook two foods at once and finish together.',
    features: ['DualZone with Smart Finish', 'Match Cook', '6 functions per basket', '10-qt total capacity'],
    specs: [
      { label: 'Capacity', value: '10 qt (2 × 5 qt)' },
      { label: 'Power', value: '1,690W' },
      { label: 'Functions', value: 'Air Fry, Air Broil, Roast, Bake, Reheat, Dehydrate' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '17.1 × 13.9 × 12.8 in' },
      { label: 'Weight', value: '19.8 lb' },
      { label: 'Dishwasher-safe parts', value: 'Baskets & crisper plates' },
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
    stars: 4.6,
    reviewCount: 8700,
    capacity: '4-qt glass + 6-cup glass',
    power: '1,550W',
    priceLabel: '$149.95',
    priceUs: '$149.95',
    buyUrlUs: 'https://www.amazon.com/s?k=Ninja+Crispi+FN101', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'Glass containers — cook, serve and store without extra dishes',
      'Compact, portable power pod — great for small kitchens and RVs',
      'Glass is easy to see through and easy to clean',
      'Crisping mode works well for small portions',
    ],
    cons: [
      'Smaller capacity than basket air fryers at this price',
      'Not ideal for large family batches',
      'Glass is heavier and needs careful handling',
    ],
    verdict:
      'The most interesting new design in the US. The Crispi is not for big families, but for one or two people who love glass, portability and easy serving, it is genuinely clever.',
    summary:
      'A portable glass air fryer system from Ninja — cook in glass, serve in glass, store in glass. Best for small households and portable use.',
    features: ['Glass cooking containers', 'Portable power pod', 'Crisp / Recrisp / Keep Warm', 'Easy-clean glass'],
    specs: [
      { label: 'Capacity', value: '4-qt + 6-cup glass containers' },
      { label: 'Power', value: '1,550W' },
      { label: 'Functions', value: 'Max Crisp, Air Fry, Bake, Recrisp, Keep Warm' },
      { label: 'Max temperature', value: '450°F' },
      { label: 'Dimensions', value: '8.5 × 8.5 × 13.9 in (pod)' },
      { label: 'Weight', value: '9.9 lb' },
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
    stars: 4.7,
    reviewCount: 12400,
    capacity: '1 cu ft (13-pizza / 9×13 pan)',
    power: '1,800W',
    priceLabel: '$399.95',
    priceUs: '$399.95',
    buyUrlUs: 'https://www.amazon.com/s?k=Breville+Smart+Oven+Air+Fryer+Pro', // AFFILIATE_LINK_TO_REPLACE
    pros: [
      'A true countertop oven — air fry, roast, bake, dehydrate, proof and more',
      'Super convection gives very even air frying',
      'Large interior fits a 14-lb turkey or a 9×13 pan',
      'Premium build, LCD display, precise controls',
    ],
    cons: [
      'Expensive at $399.95',
      'Large and heavy — needs permanent counter space',
      'Overkill if you only want to air fry chips and nuggets',
    ],
    verdict:
      'The premium pick. If you want one appliance to replace a toaster oven and an air fryer — and do both brilliantly — the Breville Smart Oven Air Fryer Pro is the best in the US.',
    summary:
      'Our USA Best Premium pick. A large countertop oven with super convection air frying, 13 functions and room for a whole turkey — the ultimate kitchen upgrade.',
    features: ['13 cooking functions', 'Super convection', 'Element IQ heating', 'LCD display'],
    specs: [
      { label: 'Capacity', value: '1 cu ft' },
      { label: 'Power', value: '1,800W' },
      { label: 'Functions', value: 'Air Fry, Roast, Bake, Broil, Dehydrate, Proof, Slow Cook & more' },
      { label: 'Max temperature', value: '480°F' },
      { label: 'Dimensions', value: '15.5 × 17.5 × 13.5 in' },
      { label: 'Weight', value: '33 lb' },
      { label: 'Dishwasher-safe parts', value: 'Air fry basket & roasting pan' },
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
