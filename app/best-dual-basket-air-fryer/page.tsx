import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { Breadcrumbs, AffiliateNote, ScoreBar, BuyButton, AwardBuyBox } from '@/components/ui';
import { Faq } from '@/components/Faq';
import './article.css';

export const metadata: Metadata = siteMetadata({
  title: 'Best Dual Basket Air Fryer 2027: DZ901 vs TwinFry vs DoubleStack',
  description:
    'Best dual basket air fryer 2027: DZ901 vs TwinFry vs DoubleStack, per-basket size, whole-chicken fit, counter footprint, sync cooking, coating and prices checked.',
  path: '/best-dual-basket-air-fryer',
  ogImage: 'https://airfryersbuy.com/images/best-dual-basket-air-fryer/best-dual-basket-air-fryer-featured.webp',
  keywords: [
    'best dual basket air fryer',
    'best dual basket air fryer 2027',
    'dual basket air fryer',
    'best dual zone air fryer',
    'best dual drawer air fryer uk',
    'best dual basket air fryer for family of 4',
    'best large dual basket air fryer 10 qt',
    'best dual basket air fryer under $200',
    'dual basket vs single basket air fryer',
    'is a dual basket air fryer worth it',
    'dual basket air fryer with divider',
    'stacked dual basket air fryer',
    'dual basket air fryer with window',
    'ninja dz901 review',
    'ninja dz901 vs dz401',
    'cosori twinfry review',
    'ninja doublestack sl401 review',
    'ninja af500uk flexdrawer',
    'ninja af400uk vs sl400uk',
  ],
});

const faqs = [
  {
    q: 'What is the best dual basket air fryer in 2027?',
    a: 'For most USA buyers, the Ninja DualZone DZ901 at $199.99 (checked 22 Dec 2026). Two equal 5-qt baskets, Smart Finish so a main and a side land together, and Match Cook for double batches. Buy the Cosori TwinFry 9-Qt at $159.96 instead if a whole chicken or one big tray matters more than two sealed drawers — its divider comes out. Buy the Ninja DoubleStack XL SL401 at $209.95 if your counter is narrow but tall. In the UK, the Ninja AF500UK FlexDrawer at £189 is the best value, and the AF400UK at £239.99 is the proven sealed-drawer pick.',
  },
  {
    q: 'Is a dual basket air fryer worth it vs a single basket?',
    a: 'Yes if you cook two foods together most nights — chicken and fries, salmon and vegetables, wings two ways. That is the whole point, and sync cooking ends the cold-side problem. No if you mostly cook one food: a good 6-qt single basket gives you a wider floor for that one food, crisps a big batch better, costs less and takes less counter. A dual basket is two small baskets, not one big one. That one sentence decides most purchases.',
  },
  {
    q: 'What size dual basket air fryer do I need for a family of 4 or 6?',
    a: 'Family of 4: 9–10 qt total, meaning about 4.5–5 qt per basket. Family of 6: the same 10-qt class works for main-plus-side cooking, but check the per-basket floor, not the total — two 5-qt baskets cannot hold one wide tray. Couples and small families can use 8 qt (2 × 4 qt), like the Instant Vortex Plus Dual, if the smaller baskets still fit your usual portions. If you regularly cook one large item for six, a divider model used as one big basket, or a large single basket, fits better.',
  },
  {
    q: 'Dual basket, dual zone, dual drawer — are they the same thing?',
    a: 'Yes. USA shops mostly say dual basket, UK shops mostly say dual zone or dual drawer, and cheap retailer listings say double basket or twin basket. They all mean two cooking zones. The real difference is the layout: two sealed side-by-side drawers, two stacked drawers, one drawer split by a removable divider, or unequal baskets. Layout changes cleaning, whole-chicken fit and counter shape more than the name on the box.',
  },
  {
    q: 'Can both baskets cook at different temperatures and finish together?',
    a: 'Yes. Ninja Smart Finish, Cosori Sync and Instant SyncFinish all delay the shorter cook so both zones finish at the same moment, at different temperatures. Understand the limit: sync only staggers the start. It does not equalise browning, and it does not give each basket full power. You still shake fries and turn chicken. Owners praise sync when it is used for a main and a side, and complain when they expected both baskets to cook as fast as one single basket.',
  },
  {
    q: 'Why does my dual basket cook slower with both baskets running?',
    a: 'Power. A USA dual basket draws roughly 1,650–1,750W in total from a 120V circuit, and that power is split across two zones. Run both baskets and each zone gets less heat than a single basket would, so guide times can stretch, sometimes a lot on full loads. UK models like the AF400UK, AF500UK and SL400UK draw 2,470W on 240V, so they are less constrained. Practical fix: do not crowd either basket, shake halfway, and add time when both zones are full instead of trusting the packet.',
  },
  {
    q: 'Can I cook a whole chicken in a dual basket air fryer?',
    a: 'Only in the right layout. Narrow equal baskets like the DZ901 and Instant Dual do not fit a whole chicken, whatever the total quarts say. Divider models do: the Cosori TwinFry with the divider out fits about a 4-lb chicken in one 9-qt space, and the UK AF500UK MegaZone fits a much larger bird. Philips unequal models fit about a 1.2kg chicken in the big drawer. Shape beats quarts — a chicken needs floor width and height, not a big number split in two.',
  },
  {
    q: 'Ninja DZ901 vs DZ401 — what changed, and is the DZ401 discontinued?',
    a: 'The DZ901 is the current successor: two 5-qt baskets, Smart Finish and Match, 1,690W, maximum 400°F. The older DZ401 also had two 5-qt baskets and Air Broil to 450°F, so the DZ901 is not better in every spec — it is newer, current and supported. Ninja no longer pushes the DZ401 as its main dual model, and many rival guides still lead with retired DZ201 and DZ401 picks at stale prices. Buy the DZ901 for current stock and warranty, and only buy a DZ401 if the exact model, seller and price are clearly better.',
  },
  {
    q: 'Cosori TwinFry divider vs two separate baskets — which is better?',
    a: 'Divider wins on flexibility: two 4.5-qt zones today, one 9-qt basket for a chicken or traybake tomorrow. Separate sealed drawers win on true independence and cleaning: opening one drawer does not pause the other, grease stays in its own drawer, and you wash only the drawer you used. With a divider you wash the whole giant drawer even if you used half, and heat and grease can creep under the divider. Choose flexibility or independence — no model gives you both perfectly.',
  },
  {
    q: 'Does the stacked DoubleStack cook evenly?',
    a: 'Mostly, if you shake. The DoubleStack saves counter width by stacking two drawers, but heat comes from the rear, and several hands-on reviews found front-to-back uneven browning. Shaking and rotating halfway fixes most of it; owners who shake report good fries, chicken and salmon. Skip it if you hate shaking, if your cabinets are low, or if your counter is shallow — it trades width for depth and height.',
  },
  {
    q: 'How much counter space do I really need?',
    a: 'Measure four things: width, depth with the drawer pulled fully out, height under your cabinets, and rear vent clearance. A side-by-side dual like the DZ901 is about 17 inches wide. The DoubleStack SL401 is narrow but about 20.8 inches deep and 17.7 inches tall. Divider models need the deepest pull-out because one huge drawer slides toward you. Most returns and regrets come from footprint, not cooking. Tape the footprint on your counter before you buy.',
  },
  {
    q: 'Are dual basket coatings PFAS-free?',
    a: 'Only where the maker says so, in the maker’s exact words. Cosori markets the TwinFry basket as PFAS-free ceramic. Ninja and Instant do not give the same clear PFAS-free promise for these dual models, so do not let a roundup upgrade their coating for them. Whatever the coating, hand-wash, skip metal utensils and abrasive pads, and replace a basket that is flaking. Coating peeling is a repeat owner complaint on Ninja DualZone models, including some hand-wash-only owners.',
  },
  {
    q: 'What is the best dual basket air fryer under $200 or £200?',
    a: 'USA under $200: the Cosori TwinFry at $159.96 is the value pick, and the DZ901 at $199.99 sits right on the line — recheck both on the day, because the DZ950 thermometer model was seen at a $129.99 sale price on 22 Dec 2026 and a live sale like that changes the ranking. UK under £200: the AF500UK FlexDrawer at £189 is the standout. Do not buy a retired model at full price just to stay under a budget line.',
  },
];

type Pick = {
  id: string;
  rank: string;
  name: string;
  badge: string;
  score: number;
  price: string;
  priceNote: string;
  href: string;
  image?: string;
  alt: string;
  title: string;
  verdict: string[];
  buyIf: string;
  skipIf: string;
  pros: string[];
  cons: string[];
  food: string;
  counter: string;
  clean: string;
  specs: { label: string; value: string }[];
  reviewHref?: string;
  reviewLabel?: string;
};

const usaPicks: Pick[] = [
  {
    id: 'ninja-dz901',
    rank: '01',
    name: 'Ninja DualZone DZ901 10-Qt',
    badge: 'Best Overall Dual Basket — USA',
    score: 9.2,
    price: '$199.99',
    priceNote: 'Checked 22 Dec 2026. Recheck before you buy — Ninja dual prices move.',
    href: 'https://www.amazon.com/dp/B0H1DB4KLX?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-dualzone-dz901.webp',
    alt: 'Ninja DualZone DZ901 10-qt dual basket air fryer with two 5-qt baskets',
    title: 'Ninja DualZone DZ901 — Best Dual Basket Air Fryer 2027',
    verdict: [
      'Pick the DZ901 if your normal dinner is a protein in one basket and fries or vegetables in the other. Its advantage is not the 10-qt headline; it is that both sides are a usable 5 qt, so neither meal becomes the cramped side dish. Chicken in one side, fries in the other, Smart Finish staggers the start, dinner lands together. Match Cook copies one setting across both baskets when you want a double batch of the same food.',
      'Be clear about what it is not. Each basket is narrow, so a whole chicken and a pizza do not fit, and the 400°F maximum is lower than the old DZ401’s 450°F Air Broil. The DZ901 is also a newer model with a thin ratings base compared with the retired models it replaces, so anyone quoting a huge star count for it is borrowing the DZ201’s record. We rank it first on layout, current availability, basket size per side and the proven DualZone idea — not on a fake lab test.',
    ],
    buyIf: 'you cook a main and a side together for 4–6 people and want two sealed, equal baskets.',
    skipIf: 'you need a whole chicken, a wide tray, 450°F broiling, or a small counter footprint.',
    pros: [
      'Two equal 5-qt baskets — no small side to plan around',
      'Smart Finish and Match Cook are simple and genuinely useful',
      'Sealed drawers: open one side without pausing the other',
      'Current model with current stock and warranty, unlike retired DZ201/DZ401 picks',
    ],
    cons: [
      'Narrow baskets — no whole chicken, no pizza, flat items are tight',
      '400°F maximum, lower than DZ401 and DZ950 broil heat',
      'Wide and heavy — a permanent counter resident, about 17 in across',
      'Newer model, thin long-term owner record; coating peeling is a DualZone family complaint',
    ],
    food: 'Real food: a family main in one basket and fries or vegetables in the other is the sweet spot. Wings and fries crisp well in a single layer with a shake; crowd either basket and they steam. Two batches of the same food via Match beats one overloaded basket every time.',
    counter: 'Counter: measure width first, then drawer pull-out and rear vent space. At roughly 17 inches wide and 19.4 lb, this is not a cupboard appliance for most kitchens. If you must store it after every use, buy smaller.',
    clean: 'Cleaning and coating: crisper plates are the easy part; hand-wash the baskets to protect the coating. Ninja does not make the same clear PFAS-free promise Cosori makes for TwinFry, so judge the coating on care, not marketing.',
    specs: [
      { label: 'Layout', value: 'Side-by-side, two sealed drawers' },
      { label: 'Capacity', value: '10 qt total — 2 × 5 qt per basket' },
      { label: 'Power / max temp', value: '1,690W / 400°F' },
      { label: 'Sync', value: 'Smart Finish + Match Cook' },
      { label: 'Whole chicken', value: 'No — baskets too narrow' },
      { label: 'Price checked', value: '$199.99 on 22 Dec 2026' },
    ],
    reviewHref: '/reviews/ninja-dualzone-dz901',
    reviewLabel: 'Read the full Ninja DZ901 review',
  },
  {
    id: 'cosori-twinfry',
    rank: '02',
    name: 'Cosori TwinFry 9-Qt CAF-TF901',
    badge: 'Best Divider / Whole Chicken — USA',
    score: 8.9,
    price: '$159.96',
    priceNote: 'Amazon price checked 22 Dec 2026; Cosori listed $179.99. Recheck seller and price.',
    href: 'https://www.amazon.com/dp/B0GLX9TGJV?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/cosori-twinfry-9qt.webp',
    alt: 'Cosori TwinFry 9-qt dual basket air fryer with removable divider',
    title: 'Cosori TwinFry 9-Qt — Best Divider Dual Basket Air Fryer 2027',
    verdict: [
      'Choose the TwinFry when your meals change size: two 4.5-qt zones for chicken and vegetables tonight, then one 9-qt basket for a 4-lb chicken or traybake at the weekend. With the divider in, you get two 4.5-qt zones. With it out, you get one 9-qt basket that fits about a 4-lb chicken, a traybake or a big single layer of wings. No sealed-drawer model here can change shape like that, and at $159.96 it undercuts the DZ901.',
      'The trade is independence. It is one shared drawer, so opening it pauses both zones, heat and grease can creep under the divider, and you wash the whole giant drawer even after cooking on one side. The headline 465°F is Broil only — Air Fry tops out at 400°F. Cosori markets the basket as PFAS-free ceramic, which is a maker claim, not our chemical test. Buy the flexibility with eyes open.',
    ],
    buyIf: 'you want dual cooking on weeknights and one big basket for chicken or traybakes on weekends.',
    skipIf: 'you want two truly independent drawers, hate washing a huge drawer, or have a shallow counter.',
    pros: [
      'Divider out = one 9-qt basket; whole chicken and big trays fit',
      'Best USA value here at $159.96 checked 22 Dec 2026',
      'PFAS-free ceramic basket in Cosori’s own wording',
      'Sync cooking for main-plus-side meals',
    ],
    cons: [
      'Shared drawer pauses both zones; grease can get under the divider',
      'Wash the whole drawer even if you used half of it',
      '465°F is Broil only and Air Fry stops at 400°F; piling food deep can still leave it uneven or soggy',
      'Deep pull-out — needs about 20 in plus vent clearance; newer model, thin long-term record',
    ],
    food: 'Real food: about 2.5 lb of wings in a single layer with the divider out is the party trick. With the divider in, treat each 4.5-qt zone like a medium basket — main plus side works, overloaded fries steam. Shake more than you think.',
    counter: 'Counter: the drawer is deep, roughly 19 inches, so pull-out space decides this purchase. Tape the full open depth on your counter, including where you will stand with a hot drawer.',
    clean: 'Cleaning and coating: ceramic releases well and wipes clean, but scratches are possible — no metal, no abrasives, no aerosol sprays. The sink test matters: if the giant drawer does not fit your sink, cleaning becomes the reason you stop using it.',
    specs: [
      { label: 'Layout', value: 'One drawer, removable divider' },
      { label: 'Capacity', value: '9 qt total — 2 × 4.5 qt or 1 × 9 qt' },
      { label: 'Power / max temp', value: '1,750W / 465°F Broil only, 400°F Air Fry' },
      { label: 'Sync', value: 'Sync finish' },
      { label: 'Whole chicken', value: 'Yes, about 4 lb with divider out' },
      { label: 'Price checked', value: '$159.96 Amazon / $179.99 Cosori, 22 Dec 2026' },
    ],
  },
  {
    id: 'ninja-doublestack-sl401',
    rank: '03',
    name: 'Ninja DoubleStack XL SL401',
    badge: 'Best Narrow Counter — USA',
    score: 8.8,
    price: '$209.95',
    priceNote: 'Checked 22 Dec 2026. Recheck seller and price before you buy.',
    href: 'https://www.amazon.com/dp/B0CZS6SS3Y?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-doublestack-sl401.webp',
    alt: 'Ninja DoubleStack XL SL401 stacked dual basket air fryer',
    title: 'Ninja DoubleStack XL SL401 — Best Narrow Dual Basket Air Fryer 2027',
    verdict: [
      'The DoubleStack is for the kitchen where a side-by-side dual simply does not fit. Two 5-qt drawers stack vertically, racks let you cook on two levels per drawer, and you keep true separate drawers and heaters. It can crisp fries, chicken and salmon, but only if you treat the halfway shake and turn as part of the recipe. If you want to load it and walk away, the rear-heat layout is the wrong trade.',
      'You pay in depth, height and attention. It is about 20.8 inches deep and 17.7 inches tall, so low cabinets and shallow counters fail. Heat comes from the rear, and front-to-back uneven browning is the repeat complaint — shaking halfway is not optional. Dimensions conflict across sources, so measure your space and verify the listing dimensions before ordering.',
    ],
    buyIf: 'your counter is narrow but you have depth and cabinet height, and you will shake food halfway.',
    skipIf: 'your cabinets are low, your counter is shallow, or you want set-and-forget even browning.',
    pros: [
      'Narrow width with two full 5-qt drawers',
      'Separate drawers, so opening one side does not pause the other',
      'Racks add a second level per drawer for four foods at once',
      'Sync and Match cooking like other Ninja duals',
    ],
    cons: [
      'Tall and deep — the footprint trap moves, it does not disappear',
      'Rear heat can brown the back faster; shake and rotate',
      'Racks are fiddly with gloves; heavy unit',
      '$209.95 buys the narrow shape, not more capacity than the $199.99 DZ901',
    ],
    food: 'Real food: fries and chicken pieces do well with a halfway shake; salmon is a reported strength. Whole-chicken claims conflict — Ninja claims a 5-lb chicken per basket, testers disagree — so do not buy this as your whole-chicken solution.',
    counter: 'Counter: width is the win, depth and height are the bill. Check cabinet underside height with the top drawer open, and leave rear vent room. If it sticks out past your counter edge, send it back before first use.',
    clean: 'Cleaning and coating: two drawers plus racks means more parts than a side-by-side dual. Hand-wash to protect coating, and dry handles and racks properly — trapped water is an owner annoyance.',
    specs: [
      { label: 'Layout', value: 'Stacked, two sealed drawers with racks' },
      { label: 'Capacity', value: '10 qt total — 2 × 5 qt stacked' },
      { label: 'Footprint', value: 'About 13.1 W × 20.8 D × 17.7 H in — verify listing' },
      { label: 'Sync', value: 'Smart Finish + Match Cook' },
      { label: 'Whole chicken', value: 'Disputed — do not rely on it' },
      { label: 'Price checked', value: '$209.95 on 22 Dec 2026' },
    ],
  },
  {
    id: 'instant-vortex-dual',
    rank: '04',
    name: 'Instant Vortex Plus Dual 8-Qt',
    badge: 'Best Windows — USA',
    score: 8.5,
    price: 'See price',
    priceNote: 'Exact USA SKU, ASIN and price not safely verified — search link only, no guessed ASIN.',
    href: 'https://www.amazon.com/s?k=Instant+Vortex+Plus+Dual+8+Qt&tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/instant-vortex-plus-dual-8qt.webp',
    alt: 'Instant Vortex Plus Dual 8-qt dual basket air fryer with ClearCook windows',
    title: 'Instant Vortex Plus Dual 8-Qt — Best Window Dual Basket Air Fryer 2027',
    verdict: [
      'The The Instant reason to exist is simple: you can check browning through the ClearCook windows instead of opening a drawer and losing heat. That matters most for fries, wings and other foods where color tells you more than the timer. ClearCook windows and lights let you watch food without dumping heat, SyncFinish lands both baskets together, and fries and wings get good tester reports. For couples and small families, 2 × 4 qt is enough and the unit is less imposing than the 10-qt Ninjas.',
      'It is also the smallest dual here. Four quarts per side means no whole chicken and tighter family portions, windows grease and fog if you do not wipe them after fatty cooks, and both-drawer cooking still slows down under the USA power split. Because the exact USA variant, ASIN and price were not safely verified in Phase 1 research, we link to Amazon search instead of guessing a product page.',
    ],
    buyIf: 'you cook for 2–4, love watching browning through a window, and want a smaller dual.',
    skipIf: 'you feed 5–6, need whole chicken, or will not wipe windows after fatty food.',
    pros: [
      'ClearCook windows — check browning without opening and losing heat',
      'SyncFinish and SyncCook for main-plus-side timing',
      'Smaller footprint than 10-qt side-by-side models',
      'Friendly controls and even fries/wings in tester reports',
    ],
    cons: [
      'Smallest baskets here — 2 × 4 qt, no whole chicken',
      'Windows grease, fog and condense; the feature dies if not wiped',
      'Exact USA ASIN/price unverified — check model and seller carefully',
      'Coating chemistry unspecified; touchscreen can be finicky mid-cycle',
    ],
    food: 'Real food: fries and wings in a single layer are the strength. Family-of-four mains fit if portions are sensible; family-of-six batch cooking will feel tight. Use the window, but still shake.',
    counter: 'Counter: easier to place than the big Ninjas, but still measure pull-out and rear exhaust. Do not push it flush against a wall — rear exhaust needs room.',
    clean: 'Cleaning and coating: wipe windows after fatty cooks or they stay cloudy. Hand-wash baskets, avoid abrasives, and do not assume a PFAS-free claim Instant has not made clearly for this model.',
    specs: [
      { label: 'Layout', value: 'Side-by-side, two drawers with windows' },
      { label: 'Capacity', value: '8 qt total — 2 × 4 qt per basket' },
      { label: 'Power / max temp', value: 'About 1,700W / 400°F class — verify exact variant' },
      { label: 'Sync', value: 'SyncFinish + SyncCook' },
      { label: 'Whole chicken', value: 'No' },
      { label: 'Price checked', value: 'Not verified — search link, check exact model' },
    ],
  },
  {
    id: 'ninja-dz950',
    rank: '05',
    name: 'Ninja DualZone Pro DZ950',
    badge: 'Premium Thermometer / Deal Watch — USA',
    score: 9.0,
    price: '$129.99 sale',
    priceNote: 'Sale price seen 22 Dec 2026 — volatile. If still live, it may beat the DZ901 on value.',
    href: 'https://www.amazon.com/dp/B0HBCWRTJC?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-dualzone-pro-dz950.webp',
    alt: 'Ninja DualZone Pro DZ950 dual basket air fryer with probe thermometer',
    title: 'Ninja DualZone Pro DZ950 — Premium Dual Basket Air Fryer 2027',
    verdict: [
      'The DZ950 is the premium dual: two 5-qt baskets, a probe thermometer so chicken and roasts finish at temperature instead of guesswork, and 450°F heat the DZ901 does not have. Independent testing of the DZ950 found stronger crisping than its DZ550 sibling. On features, this is the strongest USA pick here: two 5-qt baskets, 450°F heat and a probe for chicken and roasts. It is ranked fifth only because the $129.99 price seen on 22 Dec 2026 was a volatile sale price, not a price we can promise today.',
      'Read the rank this way: at a normal premium price, most buyers should start with the DZ901 or TwinFry. If the $129.99 sale is still live, the DZ950 moves to first choice for buyers who have counter space for it. It was seen at a $129.99 sale price on 22 Dec 2026, far below normal premium pricing. If that sale is still live when you click, buy it ahead of the DZ901. If it has bounced back to full premium price, most families get better value from the DZ901 or TwinFry. The probe also serves one zone, placement matters, and a dry overcooked breast is still possible if the probe sits wrong.',
    ],
    buyIf: 'the sale price is live, or you cook probe-worthy chicken and roasts often enough to pay premium.',
    skipIf: 'the price has jumped back up and you do not need a thermometer or 450°F heat.',
    pros: [
      'Probe thermometer — cook protein to temperature, not hope',
      '450°F heat for a harder final broil than the 400°F DZ901',
      'Two 5-qt baskets with Ninja sync cooking',
      'At the $129.99 sale seen 22 Dec 2026, outstanding value',
    ],
    cons: [
      'Sale price is volatile — ranking flips if it ends',
      'Probe covers one basket only, so the second food still cooks by time and color',
      'Large footprint, newer model, thin long-term record',
      'Probe storage and placement need care',
    ],
    food: 'Real food: chicken pieces, roasts and wings benefit most from probe plus high heat. Still narrow baskets — probe does not make a whole chicken fit a 5-qt side.',
    counter: 'Counter: treat it like the DZ901 — wide, heavy, permanent. Measure pull-out and vent clearance before the sale timer pressures you.',
    clean: 'Cleaning and coating: hand-wash baskets and probe parts as directed, protect the coating, and store the probe where it will not get bent in a drawer.',
    specs: [
      { label: 'Layout', value: 'Side-by-side, two sealed drawers + probe' },
      { label: 'Capacity', value: '10 qt total — 2 × 5 qt per basket' },
      { label: 'Power / max temp', value: '1,650W / 450°F' },
      { label: 'Sync', value: 'Smart Finish + Match Cook' },
      { label: 'Whole chicken', value: 'No — narrow baskets' },
      { label: 'Price checked', value: '$129.99 sale seen 22 Dec 2026 — recheck live' },
    ],
  },
];

const ukPicks: Pick[] = [
  {
    id: 'ninja-af500uk',
    rank: 'UK 01',
    name: 'Ninja AF500UK FlexDrawer 10.4L',
    badge: 'Best Dual Zone Value — UK',
    score: 9.3,
    price: '£189',
    priceNote: 'Checked 22 Dec 2026. ASIN conflict in research — search link only, verify exact listing.',
    href: 'https://www.amazon.co.uk/s?k=Ninja+AF500UK+FlexDrawer&tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-af500uk-flexdrawer.webp',
    alt: 'Ninja AF500UK FlexDrawer 10.4L dual zone air fryer with MegaZone',
    title: 'Ninja AF500UK FlexDrawer — Best Dual Zone Air Fryer UK 2027',
    verdict: [
      'In the UK, this is the dual-zone buy. The FlexDrawer divider gives you two 5.2L zones or one 10.4L MegaZone that fits a large whole chicken or a joint — the flexibility UK families actually use for Sunday roasts and traybakes. At £189 (checked 22 Dec 2026), it costs less than the AF400UK and still gives you the one thing sealed drawers cannot: a single 10.4L space when a chicken or joint needs it.',
      'Costs: it is loud, the giant drawer is awkward to wash and too big for many dishwashers, heat bleeds across the divider, and you wash the whole drawer after half use. Research found conflicting ASINs for this model, so we use an Amazon UK search link and tell you to verify AF500UK on the listing rather than guessing a direct link.',
    ],
    buyIf: 'you are in the UK and want dual zones plus a MegaZone for chicken, joints and traybakes.',
    skipIf: 'you hate washing one huge drawer, need quiet cooking, or want two sealed independent drawers.',
    pros: [
      'MegaZone fits large chicken/joint; divider for two zones',
      '£189 checked 22 Dec 2026 — best UK dual value here',
      '2,470W UK power — less both-zone slowdown than USA models',
      'Two 5.2L zones are roomier per side than most duals',
    ],
    cons: [
      'Loud in owner reports; giant drawer cleaning is the main gripe',
      'Heat bleed across divider; wash whole drawer after half use',
      'Wide body and deep pull-out — measure worktop and sink',
      'ASIN conflict in research — verify exact listing',
    ],
    food: 'Real food: whole chicken, roast joint, traybake and two-zone family dinners. Owners report the divider novelty can wear off and MegaZone becomes the default — that is fine, it is the point.',
    counter: 'Counter: about 32 × 50cm class body with a deep drawer pull-out. Check worktop depth, cupboard height and sink size before buying.',
    clean: 'Cleaning and coating: one huge drawer, two hands, divider storage. Hand-wash to protect coating and divider slots; check for scratching around the divider.',
    specs: [
      { label: 'Layout', value: 'One drawer, removable divider / MegaZone' },
      { label: 'Capacity', value: '10.4L total — 2 × 5.2L or 1 × 10.4L' },
      { label: 'Power', value: '2,470W UK' },
      { label: 'Sync', value: 'Sync + Match' },
      { label: 'Whole chicken', value: 'Yes — large bird in MegaZone' },
      { label: 'Price checked', value: '£189 on 22 Dec 2026 — search link, verify ASIN' },
    ],
  },
  {
    id: 'ninja-af400uk',
    rank: 'UK 02',
    name: 'Ninja Foodi Max Dual Zone AF400UK',
    badge: 'Best Proven Sealed Drawers — UK',
    score: 9.1,
    price: '£239.99',
    priceNote: 'Checked 22 Dec 2026. Watch for DZ400UK successor wording on listings.',
    href: 'https://www.amazon.co.uk/dp/B09BZR9JFG?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-af400uk.webp',
    alt: 'Ninja Foodi Max Dual Zone AF400UK 9.5L dual drawer air fryer',
    title: 'Ninja AF400UK — Best Proven Dual Zone Air Fryer UK 2027',
    verdict: [
      'The AF400UK is the proven UK dual: two sealed 4.75L drawers, Sync and Match, excellent chips and wings in tester reports, and a deep owner base. If you want true independence — open one drawer, the other keeps cooking — and easy one-drawer cleaning, this is still the safe UK pick.',
      'The hard part is the price: £239.99 (checked 22 Dec 2026) when the AF500UK, with its bigger MegaZone, was £189. Coating peeling and occasional breakdowns appear in owner reports, Max Crisp is loud, and there is no shake reminder. Also watch successor wording: DZ400UK appears as the newer name, so check the exact model on the listing.',
    ],
    buyIf: 'you want proven sealed drawers, sync cooking and easy cleaning, and the price drops or trust matters most.',
    skipIf: 'you want MegaZone flexibility or best value at today’s £239.99.',
    pros: [
      'Proven UK dual-zone with deep owner and tester record',
      'Sealed drawers — true independence, wash one drawer only',
      'Sync accuracy praised; chips and wings are strengths',
      '2,470W UK power and 2-year UK warranty class',
    ],
    cons: [
      '£239.99 is weak value beside AF500UK at £189',
      'Coating peeling repeat complaint; no shake reminder',
      'Wide 41.5cm body, pull-out depth about 56cm',
      'Loud on Max Crisp; check AF400UK vs DZ400UK listing wording',
    ],
    food: 'Real food: chips, wings, chicken pieces and main-plus-side family meals. Do not buy it expecting a whole chicken to sit comfortably in one 4.75L drawer — owners and testers disagree on that fit, so plan on chicken pieces across one or both drawers.',
    counter: 'Counter: 41.5cm wide is the headline, pull-out depth is the surprise. Measure to the wall, then add drawer travel and standing room.',
    clean: 'Cleaning and coating: separate drawers are the easiest clean here. Hand-wash despite dishwasher claims if coating life matters to you, and replace flaking baskets.',
    specs: [
      { label: 'Layout', value: 'Side-by-side, two sealed drawers' },
      { label: 'Capacity', value: '9.5L total — 2 × 4.75L per drawer' },
      { label: 'Power', value: '2,470W UK' },
      { label: 'Sync', value: 'Sync + Match' },
      { label: 'Whole chicken', value: 'Disputed in one drawer — pieces safer' },
      { label: 'Price checked', value: '£239.99 on 22 Dec 2026' },
    ],
    reviewHref: '/reviews/ninja-foodi-max-dual-af400uk',
    reviewLabel: 'Read the full Ninja AF400UK review',
  },
  {
    id: 'ninja-sl400uk',
    rank: 'UK 03',
    name: 'Ninja Double Stack XL SL400UK',
    badge: 'Best Narrow Worktop — UK',
    score: 8.9,
    price: '£229–£269.99',
    priceNote: 'Amazon snapshots £229, SharkNinja £269.99, checked 22 Dec 2026. Recheck seller.',
    href: 'https://www.amazon.co.uk/dp/B0CXTPK12L?tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/ninja-sl400uk.webp',
    alt: 'Ninja Double Stack XL SL400UK stacked dual zone air fryer',
    title: 'Ninja SL400UK Double Stack — Best Narrow Dual Zone Air Fryer UK 2027',
    verdict: [
      'The SL400UK gives UK kitchens the AF400UK idea in a narrow stacked body: two 4.75L drawers, Sync and Match, racks for two levels. If worktop width is your blocker, this is the UK answer.',
      'What you save in width, you pay back in depth and height — about 47cm deep and 38.5cm tall — so a shallow worktop or low wall cupboards can rule it out before cooking even starts. Rear heat means shake and rotate for even browning, racks are fiddly with gloves, and price snapshots conflicted between £229 and £269.99 — recheck the exact seller before judging value against the AF500UK.',
    ],
    buyIf: 'your UK worktop is narrow but deep and tall enough, and you will shake food halfway.',
    skipIf: 'your cupboards are low, worktop shallow, or AF500UK flexibility matters more.',
    pros: [
      'Narrow stacked body with two 4.75L drawers',
      'Sync and Match, racks for four foods at once',
      'Strong tester record for crisping when shaken',
      '2,470W UK power',
    ],
    cons: [
      '47cm deep and 38.5cm tall — measure before buying',
      'Front-to-back uneven browning without shake/rotate',
      'Price conflict £229–£269.99 — seller check required',
      'Racks awkward with gloves; heavy unit',
    ],
    food: 'Real food: chips, chicken and salmon crisp well with shaking. Do not rely on whole-chicken-per-drawer claims; pieces and joints that fit the drawer shape cook more evenly.',
    counter: 'Counter: saves width, spends depth and height. Check cupboard underside with top drawer open and rear vent clearance.',
    clean: 'Cleaning and coating: two drawers plus racks, more parts to wash. Hand-wash to protect coating and dry racks fully.',
    specs: [
      { label: 'Layout', value: 'Stacked, two sealed drawers with racks' },
      { label: 'Capacity', value: '9.5L total — 2 × 4.75L stacked' },
      { label: 'Power', value: '2,470W UK' },
      { label: 'Sync', value: 'Sync + Match' },
      { label: 'Whole chicken', value: 'Disputed — pieces safer' },
      { label: 'Price checked', value: '£229–£269.99 on 22 Dec 2026' },
    ],
    reviewHref: '/reviews/ninja-double-stack-xl-sl400uk',
    reviewLabel: 'Read the full Ninja SL400UK review',
  },
  {
    id: 'philips-dual',
    rank: 'UK 04',
    name: 'Philips NA352 / 5000 Series Unequal Dual',
    badge: 'Best Unequal Baskets — UK',
    score: 8.7,
    price: 'See price',
    priceNote: 'Exact ASIN and price not safely verified — search link only, confirm exact model before buying.',
    href: 'https://www.amazon.co.uk/s?k=Philips+5000+Series+Dual+Basket+Air+Fryer+Steam&tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/philips-na352-dual-basket.webp',
    alt: 'Philips NA352 dual basket air fryer with unequal 6L and 3L drawers',
    title: 'Philips NA352 Dual Basket — Best Unequal Dual Basket Air Fryer 2027',
    verdict: [
      'Philips splits the space the way a lot of family dinners actually look: roughly 6L for the main, roughly 3L for the side. Owners report about a 1.2kg chicken in the big drawer while chips or fish fingers cook in the small one. If your dinners look like that, equal drawers waste space and this split is smarter.',
      'Check the exact model before paying. NA352 and 5000 Series features differ, some versions cap at 200°C, and steam on the 5000 serves the large drawer only. We could not pin down one exact ASIN and price for this range, so the button opens a search rather than a single listing — confirm the model name on the page you land on.',
    ],
    buyIf: 'your meals are usually one big main plus a smaller side.',
    skipIf: 'you cook two equal family batches or need high-heat broiling.',
    pros: ['Unequal 6L + 3L split matches main-plus-side meals','Big drawer fits about a 1.2kg chicken','Steam on 5000 Series large drawer, where fitted','Small side avoids heating a huge basket for tiny portions'],
    cons: ['Small drawer frustrates equal-batch cooking','Icon controls have a learning curve','Some models cap at 200°C — check exact version','Exact ASIN/price unverified — verify listing carefully'],
    food: 'Real food: chicken in the big drawer, chips or fish fingers in the small drawer. Wings spread in the big side; deep piles in the small side steam.',
    counter: 'Counter: measure the exact model width, pull-out and cupboard height; dimensions vary across the Philips dual range.',
    clean: 'Cleaning: soak the small drawer sooner; tight space makes stuck-on bits harder to scrub without harming coating.',
    specs: [
      { label: 'Layout', value: 'Unequal side-by-side drawers' },
      { label: 'Capacity', value: 'About 6L + 3L' },
      { label: 'Max temp', value: '200°C cap on some models — verify exact version' },
      { label: 'Sync', value: 'Model dependent — check listing' },
      { label: 'Whole chicken', value: 'Yes, about 1.2kg in big drawer' },
      { label: 'Price checked', value: 'Not verified — search link' },
    ],
  },
  {
    id: 'tower-t17088',
    rank: 'UK 05',
    name: 'Tower Vortx T17088 9L Dual Basket',
    badge: 'Best Budget Dual Basket — UK',
    score: 8.4,
    price: '£79–£112',
    priceNote: 'Prices seen £79–£112 in Dec 2026 checks, stock volatile. Recheck live price and seller.',
    href: 'https://www.amazon.co.uk/s?k=Tower+Vortx+T17088+9L+Dual+Basket&tag=pcexplorers-20',
    image: '/images/best-dual-basket-air-fryer/tower-vortx-t17088.webp',
    alt: 'Tower Vortx T17088 9L dual basket air fryer with two 4.5L drawers',
    title: 'Tower Vortx T17088 — Best Budget Dual Basket Air Fryer UK 2027',
    verdict: [
      'The Tower is the budget reality check: two 4.5L drawers, Smart Finish and Match Cook, for less than half AF400UK money at prices seen in December 2026. Chips one side, chicken the other, finish together — the core dual-basket job without premium polish.',
      'You give up Ninja build feel, proven coating life and strong replacement-parts support. Stock and price swing hard, so timing matters. Register the warranty extension on arrival and keep the receipt; that free step is part of the value case.',
    ],
    buyIf: 'budget is the blocker and you want dual cooking now.',
    skipIf: 'you want premium build, MegaZone flexibility or long parts support.',
    pros: ['Two 4.5L drawers at budget money','Smart Finish and Match Cook included','12 presets with individual drawer control','Warranty extendable when registered'],
    cons: ['Price and stock volatile — £79–£112 seen','Budget build and coating care matter more','Weaker replacement-parts support than Ninja','Power claims conflict across listings'],
    food: 'Real food: family chips, wings and chicken pieces in a single layer. Plan on feeding four properly; any ‘up to eight’ claim means eight modest portions, not eight hungry adults.',
    counter: 'Counter: about 38.5cm wide in listings checked; measure pull-out and cupboard height before buying.',
    clean: 'Cleaning: hand-wash, soak stuck food, no metal tools or abrasive pads on budget coating.',
    specs: [
      { label: 'Layout', value: 'Side-by-side, two sealed drawers' },
      { label: 'Capacity', value: '9L total — 2 × 4.5L per drawer' },
      { label: 'Power', value: 'About 2,400–2,600W — listings conflict' },
      { label: 'Sync', value: 'Smart Finish + Match Cook' },
      { label: 'Whole chicken', value: 'No — narrow drawers, pieces safer' },
      { label: 'Price checked', value: '£79–£112 seen Dec 2026 — recheck live' },
    ],
  },
];

const deepSections: Record<string, { h: string; p: string }[]> = {
  "ninja-dz901": [
    {
      "h": "Why it earns the No. 1 rank",
      "p": "Most families do not need a clever fryer. They need chicken and fries to finish at the same time on a Tuesday. That plain job is why the DZ901 sits first. Two equal 5-qt drawers mean neither side is the small leftover side, Smart Finish holds the shorter cook back, and Match Cook turns the machine into a double batch cooker for wings or fries. Owners of earlier DualZone models praise exactly that routine, and the DZ901 keeps it in a current model with current stock. At $199.99 checked 22 Dec 2026 it is not cheap, so the value case is nightly use, not a bargain sticker."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Think in floors, not quarts. Each 5-qt basket is tall and narrow, so wings, fries, chicken thighs, salmon fillets and vegetables sit well in a single layer, while a whole chicken, a pizza and wide flat items like large pork chops fight the walls. For four people, one basket can handle the main and the other the side. For six, expect to cook the larger item in two batches or accept smaller portions; two 5-qt baskets do not become a 10-qt roasting pan. Crowd fries into a deep pile and the middle steams pale; spread them, shake halfway, and they crisp. If Sunday roast chicken is your main event, buy a divider model instead and stop trying to fold a bird into a narrow drawer."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "The 400°F ceiling is the spec rivals will attack, and they have a point: the old DZ401 and the DZ950 reach 450°F for harder broiling. For normal air frying at 375–400°F, owners report the DualZone layout crisps chips and wings well. Remember the USA power split: 1,690W is shared, so both baskets full will cook slower than one basket alone. Add minutes instead of trusting packet times, shake at halfway, and let Smart Finish do the timing maths. Sync staggers the start; it does not brown food for you."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Measure width first. At roughly 17 inches across and 19.4 lb, this lives on the counter or it does not get used. Pull a drawer fully out in your mind, leave rear vent room so steam does not blast your cabinets, and check where a hot basket will land while you serve. Two fans make conversation-level noise, normal for this class but noticeable in an open-plan kitchen at night. The daily win is planning: leftovers reheat in one side while fresh fries cook in the other, and one drawer can stay clean on small nights."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Hand-wash the baskets even if a listing sounds dishwasher-friendly, use silicone or wooden tools, and soak stuck cheese instead of scrubbing. Coating peeling is the repeat DualZone family complaint, including from some careful owners, so keep your receipt and act early if flakes appear. The DZ901 also has a thin ratings base because it is newer; ignore any seller borrowing the DZ201 review count. Choose TwinFry for whole chicken, DoubleStack for narrow counters, or DZ950 if its sale price is live. Choose the DZ901 for equal sealed baskets used every night."
    }
  ],
  "cosori-twinfry": [
    {
      "h": "Why it earns its rank",
      "p": "The TwinFry is the answer to the most common dual-basket regret: each side turned out too small. Divider in, you have two 4.5-qt zones for a main and a side. Divider out, you have one 9-qt basket for a traybake, a big layer of wings or about a 4-lb chicken. That shape-changing trick is something no sealed-drawer Ninja here can copy, and at $159.96 checked 22 Dec 2026 it undercuts the DZ901 by about forty dollars. If your cooking swings between weeknight two-zone dinners and weekend one-tray meals, this layout fits real life better than equal drawers."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "With the divider out, about 2.5 lb of wings in a single layer is the party trick owners talk about, and a whole chicken has the floor width and height narrow baskets deny. Traybakes, roasted vegetables and a family pile of fries also make sense in the full 9 qt. Divider in, treat each zone like a medium basket: chicken pieces one side, fries or vegetables the other. Pizza still needs measuring against the drawer, and a deep pile of fries will steam in any layout. Spread food out, shake, and do not let the big total number talk you into overfilling."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "Read the temperature headline carefully: 465°F is Broil only, while Air Fry tops out at 400°F. That still covers normal crisping, and the short broil blast helps skin and cheese. Sync finish lets a main and side land together, but one shared drawer means opening it pauses both zones, and heat and grease can creep under the divider. Extreme splits, like dehydrating beside a hard roast, are asking too much of one shared space. Heavy crowded loads are where owners report uneven or soggy results, so single layers and a halfway shake matter more here, not less."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Depth decides this purchase. The drawer is roughly 19 inches deep, so you need about 20 inches plus vent clearance and standing room with a hot, heavy drawer in both hands. Tape the open footprint on your counter before ordering. Noise is two-fan normal, with one video summary putting it near 70dB, so late-night cooking in a small flat will be heard. Daily life is flexible: small side tonight, whole chicken Sunday. The annoyance is storage for the divider and finding counter space for the giant drawer while you serve."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Cosori markets the basket as PFAS-free ceramic, and we report that as the maker's claim, not a chemical test by us. Ceramic releases food well and wipes clean, but it can scratch, so skip metal tools, abrasive pads and aerosol sprays. Cleaning is the real cost: you wash the whole huge drawer even if you cooked on one side, grease collects under the divider, and many sinks and dishwashers will not take it. Test your sink size honestly. Pick DZ901 for sealed independence, AF500UK if you are in the UK, and TwinFry for flexibility and value."
    }
  ],
  "ninja-doublestack-sl401": [
    {
      "h": "Why it earns its rank",
      "p": "The DoubleStack exists for one kitchen problem: no width. Stacking two 5-qt drawers keeps family capacity in a narrow body, racks add a second level in each drawer, and you still get true separate drawers with Sync and Match. Owners and testers report crisp fries, chicken and salmon when food is shaken and rotated. At $209.95 checked 22 Dec 2026 it costs more than the DZ901 for the same total quarts, so you are paying for shape, not extra capacity. If width is not your problem, that premium buys you nothing."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Each drawer is a real 5 qt, so wings, fries and chicken pieces fit like the DZ901, and racks let you split foods across levels for four items at once. The racks help most with flat foods that need air around them; they annoy most when you want to tip fries out fast. Whole-chicken claims conflict: Ninja claims a 5-lb chicken per basket, testers disagree, so do not buy this as your roast-chicken solution. Pizza slices are realistic, a whole pizza needs measuring. Single layers still rule; stacked drawers do not repeal the crowding problem."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "This is the section to read twice. Heat comes from the rear, and several hands-on reviews found the back browning faster than the front. Shaking chips and rotating food halfway is part of owning this design, not an optional tip. Owners who shake report good results; set-and-forget cooks report uneven colour. Sync and Match work like other Ninja duals, landing a main and side together, but sync cannot fix front-to-back heat. There is no magic here, just a layout trade: narrow body, more attention from the cook."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Width is the win, depth and height are the bill: about 20.8 inches deep and 17.7 inches tall, so shallow counters and low cabinets fail. Check the top drawer at eye level, because pulling a hot drawer toward your face is nobody's idea of fun, and shorter cooks should test reach before buying. Leave rear vent room and a landing spot for hot racks. Dimensions conflict across sources, so verify the listing against your tape measure. If it sticks out past the counter edge, return it before first use, not after a month of bruised hips."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Two drawers plus racks means more washing than a side-by-side dual, and racks are fiddly with oven gloves on. Hand-wash to protect the coating, dry handles and racks properly, and expect crumbs and oil to escape at the rear vents when you shake. Repeat complaints are uneven browning, rack hassle and price, not the basic idea. Choose SL400UK for the same idea in the UK, DZ901 if you have width, and TwinFry if whole chicken matters. Choose DoubleStack only when narrow width is truly the blocker and you will shake food."
    }
  ],
  "instant-vortex-dual": [
    {
      "h": "Why it earns its rank",
      "p": "The Instant is for cooks who keep opening the drawer to peek. ClearCook windows and internal lights let you watch browning without dumping heat, SyncFinish lands both baskets together, and the 8-qt total is less imposing than the 10-qt Ninjas. For couples and small families that is a sensible size, not a compromise. The honest catch is buying it: the exact USA variant, ASIN and price were not safely verified in our research, so we link to Amazon search and tell you to confirm the model, seller and voltage. A window you can see through should not come with a listing you cannot."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Four quarts per side is the smallest split here. Fries and wings in a single layer are the strength, and tester reports praise even results. A family-of-four main plus side fits with sensible portions; family-of-six batch cooking will feel tight and slow. No whole chicken, no wide tray, and pizza means slices. Think of it as two medium baskets for two to four people, reheating leftovers in one side while fresh food cooks in the other. If your normal dinner already fills a 6-qt single basket, this dual will frustrate you no matter how nice the windows are."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "Expect the 400°F class ceiling and about 1,700W shared across zones, so both baskets full still cook slower than one alone. SyncFinish and SyncCook handle the timing, and the window helps you judge colour without opening, but you still shake fries halfway. Owners report the touchscreen can be finicky, especially mid-cycle changes with greasy fingers, so set the cook up carefully before pressing start. Rear exhaust needs clearance; do not shove it flush against a wall and then blame the fryer for a hot, steamy corner."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "This is the easiest dual here to place, which matters in small kitchens and rentals. Still measure drawer pull-out, rear exhaust and where hot baskets land. Daily living suits smaller households: fish fingers and chips for kids, salmon and vegetables for two, leftovers crisped while a fresh side cooks. Noise is normal two-fan level, with some owners reporting more odour early on, so run a first empty cycle with ventilation if new-appliance smell bothers you. If it will live in a cupboard, check weight and lift honestly before buying."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Windows are a feature you must maintain. Wipe them after fatty cooks or grease and condensation turn ClearCook into frosted glass, and the whole point dies. Hand-wash baskets, avoid abrasives, and do not assume a PFAS-free claim Instant has not made clearly for this model; coating chemistry is unspecified in the sources checked. Repeat complaints are fogged windows, small baskets and touchscreen quirks. Choose DZ901 for family capacity, TwinFry for flexibility, and the Instant for windows and smaller portions. Verify the exact listing twice before paying."
    }
  ],
  "ninja-dz950": [
    {
      "h": "Why it earns its rank",
      "p": "On specification this is the best dual basket here: two 5-qt baskets, 450°F heat and a probe thermometer so chicken and roasts finish at temperature instead of guesswork. Independent testing found stronger crisping than its DZ550 sibling. So why fifth? Price honesty. It was seen at a $129.99 sale price on 22 Dec 2026, far below normal premium pricing. If that sale is live when you click, it jumps ahead of the DZ901 and this ranking looks conservative. If the price has bounced back, most families get better value from the DZ901 or TwinFry. Check the live price before reading another word."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "The baskets are the same narrow 5-qt shape as the DZ901, so wings, fries, thighs, salmon and vegetables fit well in a single layer, and a whole chicken and pizza still do not. The probe changes protein cooking, not geometry: chicken pieces, pork, roasts that fit the drawer and thick chops benefit most. Place the probe in the thickest part away from bone, because a badly placed probe will happily report done while the centre lags, or dry the meat out while you wait. Carryover heat is real; pull protein a few degrees early and rest it."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "The 450°F top end is the DZ901 weakness fixed, giving harder broiling for skin, cheese and finishing. Power is 1,650W shared across zones, so the USA power split still applies when both baskets are full. Smart Finish and Match Cook handle main-plus-side timing like other Ninja duals. The probe serves one zone, so plan which food gets measured and cook the other side by time and colour. Owners who cook protein often will use it weekly; owners who mostly cook fries are paying for a feature that lives in a drawer."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Treat the footprint like the DZ901: wide, heavy and permanent. Measure width, drawer pull-out, rear vent space and a landing spot for hot baskets before a sale timer rushes you. Probe storage matters in daily life; a bent probe in a cutlery drawer is a premium feature ruined. Two-fan noise is normal for the class. The daily win is confidence: Sunday chicken pieces, pork and roasts cooked to temperature while fries finish in the other basket, instead of cutting meat open to check and losing the juices."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Hand-wash baskets and probe parts as directed, protect the coating from metal tools and abrasives, and remember coating peeling is a DualZone family complaint to watch for early while warranty help is easiest. It is a newer model with a thin long-term record, so do not borrow ratings from older Ninjas. Alternatives are clear: DZ901 for the same baskets without probe or 450°F, TwinFry for whole chicken, DoubleStack for narrow counters. Buy it on sale if the footprint fits and you will use the probe. At full premium, pay the extra only if cooking chicken, pork or roasts to temperature is a weekly job, not an occasional idea."
    }
  ],
  "ninja-af500uk": [
    {
      "h": "Why it earns the UK No. 1 rank",
      "p": "In the UK this is the dual-zone buy because it does two jobs properly. Divider in: two 5.2L zones for a main and a side. Divider out: one 10.4L MegaZone for a large whole chicken, a joint or a traybake. That is the flexibility UK families actually use, from weeknight chips to Sunday roast. At £189 (checked 22 Dec 2026), it costs less than the AF400UK and gives you a single 10.4L space when a chicken or joint needs it. Listings do not all carry the same ASIN, so our button opens an Amazon UK search instead of one product page — check that the listing says AF500UK before you pay."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Per-side space is generous: 5.2L zones handle family chips, wings and chicken pieces without the squeeze smaller duals impose. MegaZone is the headline, fitting a large bird or joint with vegetables around it, plus traybakes and a big single layer of wings. Owners report the divider novelty can wear off and MegaZone becomes the default, which is fine; that is the point of buying it. Pizza still needs measuring, and a deep pile of chips will steam in any fryer. Spread food out, shake halfway, and let the big floor do its work."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "UK 2,470W power is a real advantage: both zones running is less constrained than USA 120V models, so timings hold up better on full family loads. Sync and Match cover main-plus-side and double batches. The shared drawer trade remains: opening it pauses both zones, and heat bleeds across the divider, so extreme temperature splits are not sensible. Cook a roast and potatoes together happily; do not expect one side to dehydrate gently while the other blasts. Owners praise the cooking and complain about noise and cleaning, which tells you where the compromises live."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Measure worktop depth, cupboard height, sink size and standing room. The body is wide, the drawer pull-out is deep, and a loaded MegaZone drawer is a two-hand lift. Owners call it loud, hairdryer comparisons included, so open-plan kitchens and sleeping babies are part of the buying decision. Day to day, this is the sort of machine that earns its place: a roast without heating the whole oven, chips and chicken on a weeknight, yesterday’s leftovers warmed in one zone. If you must lift it into a cupboard after every use, be honest about weight and size before ordering."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Cleaning is the main gripe. One giant drawer must be washed whole even after half use, it is awkward in many sinks and too big for many dishwashers, and the divider needs storage. Hand-wash to protect the coating and divider slots, soak roast residue instead of scrubbing, and check for scratching around the divider. Heat bleed and noise are the other repeat complaints. Choose AF400UK for sealed independence, SL400UK for narrow worktops, and AF500UK for value and flexibility. Verify the exact listing and seller before paying."
    }
  ],
  "ninja-af400uk": [
    {
      "h": "Why it earns its rank",
      "p": "The AF400UK is the proven UK dual: two sealed 4.75L drawers, Sync and Match, and a deep owner and tester record for chips and wings. Neither side is the small leftover side, opening one drawer does not pause the other, and you wash only the drawer you used. The hard part is the price: £239.99 (checked 22 Dec 2026) when the AF500UK, with its bigger MegaZone, was £189. Buy the AF400UK for trust and independence, ideally on a price drop. Check the exact model name, because DZ400UK successor wording can confuse listings."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Equal drawers are the win. Chips get a proper layer instead of a deep pile, wings crisp rather than steam, and chicken pieces in one side with chips in the other is the family routine this machine built its name on. Whole chicken in one 4.75L drawer is disputed by owners and testers, so plan pieces, not a bird. Pizza means slices or a measured small pizza, not a large one lying flat by hope. For four to six people cooking a main plus side, the per-drawer floor is honest family size."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "UK 2,470W power means both drawers running holds timing better than USA models. Sync accuracy is praised in tester reports, landing chips and chicken together, and Match copies settings for a double batch split across drawers. Max Crisp is the setting owners reach for when they want a harder fried finish, and it is loud. The gap is no shake reminder, so set your own halfway shake habit or accept uneven chips. Controls are simple once learned; the cooking is the easy part, remembering the shake is the discipline."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Measure before falling in love: 41.5cm wide, with pull-out depth around 56cm once a drawer is fully out. Shallow worktops under low cupboards feel tight, and you need a landing spot for a hot drawer. Owners report droning noise, especially on Max Crisp, so open-plan kitchens will hear dinner cooking. Daily planning is easy because equal drawers remove portion maths, but size means it lives on the worktop full time. If daily cupboard lifting is your plan, buy smaller and save your back."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Separate drawers are the easiest clean in this guide: wash one, leave the other, fit the sink. The complaint to know is coating peeling reported by some owners over time, including careful ones, so hand-wash, skip metal tools and abrasive pads, keep the receipt, and act early if flakes appear. Occasional breakdown reports exist alongside owners running units for years. Choose AF500UK for MegaZone value, SL400UK for narrow worktops, Philips for unequal meals. Choose AF400UK for proven sealed drawers and accept the price."
    }
  ],
  "ninja-sl400uk": [
    {
      "h": "Why it earns its rank",
      "p": "The SL400UK gives UK kitchens the AF400UK idea in a narrow stacked body: two 4.75L drawers, Sync and Match, and racks for two levels in each drawer. If worktop width is your blocker, this is the UK answer. Price needs care because snapshots conflicted between £229 and £269.99 checked 22 Dec 2026; at the lower price it competes, at the higher price compare it hard against the AF500UK at £189. You are paying for shape. If you have width to spare, a side-by-side or divider model is simpler daily life."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Each drawer matches AF400UK capacity on paper, but racks change how you use it. Racks spread wings and chips across levels, then get in the way when you want to shake, turn or tip food out. Chicken pieces and salmon suit the layout; whole chicken per drawer is disputed, so pieces are the safe plan. Pizza means slices unless your measured pizza fits flat. Loose chips in one big shake-and-serve batch are where racks annoy most. Think about your top five meals and whether levels help or hinder each one."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "Read this before buying: heat comes from the rear, and testers and owners report the back browning faster than the front. Shaking chips and rotating food halfway is part of owning this design. Owners who shake report crisp results; set-and-forget cooks report uneven colour. Sync and Match still land a main and side together, and UK 2,470W power helps both drawers hold timing. Sync cannot fix front-to-back heat. Judge it as a space-saving cooker that asks for attention, not a machine that removes it."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Depth and height are the bill: about 47cm deep and 38.5cm tall. Check cupboard underside with the top drawer open, rear vent clearance, and whether shorter cooks can pull the top drawer out safely at chest or face height. Hot racks need a landing spot and gloves, every time. Daily life suits narrow kitchens with headroom and cooks who already shake food. If children will use it, test reach and drawer weight together. A fryer that saves width but fights your cupboards has solved nothing."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Cleaning is two drawers plus racks: more pieces to wash, soak and dry, and owners call racks fiddly. Hand-wash to protect coating, let parts cool before washing, and do not force racks back in while rushing. Repeat complaints are uneven rear heat, shake-and-rotate effort and rack hassle, rather than the stacked idea itself. Choose AF400UK for proven equal drawers, AF500UK for MegaZone flexibility, Philips for unequal meals. Choose SL400UK when narrow width is the true blocker and you accept hands-on cooking."
    }
  ],
  "philips-dual": [
    {
      "h": "Why it earns its rank",
      "p": "Philips unequal duals match how many families actually cook: one main event in a roughly 6L drawer, one smaller side in a roughly 3L drawer. Owners report about a 1.2kg chicken in the big side while chips or fish fingers cook in the small side. That split is smarter than equal drawers if your meals look like that most nights. Exact ASIN and price were not safely verified in research, so we use a search link and tell you to confirm NA352 versus 5000 Series, temperature cap and steam feature on the exact listing before paying."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "The big drawer takes the chicken, a family pile of wings or the larger chips batch with room to spread. The small drawer suits a modest chips portion, fish fingers, vegetables or a child's portion without heating a huge basket. Wings piled deep in the small side will steam, so keep layers honest. Pizza still needs measuring; a roomy-sounding big drawer does not guarantee a large pizza lies flat. If you regularly cook two equal family batches, the small side will frustrate you weekly. Unequal is a feature only when your meals are unequal."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "Icons are the learning curve: owners report the controls take time to understand, so first cooks feel slower than clear text displays. Once learned, main-plus-side cooking is natural. Check the exact model temperature cap, because some versions top out at 200°C / 400°F, which matters if hard broiling is your thing. Steam on the 5000 Series serves the large drawer only, not both sides, so do not buy expecting steam everywhere. Features vary by model and country; the listing in front of you is the truth, not a roundup headline."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Daily life is the test: chicken big side, chips small side, dinner done without heating the oven. If that sentence sounds like your house, this layout earns its counter space. If you cook two equal trays for a crowd, it does not. Measure worktop width, drawer pull-out and cupboard height on the exact model, because dimensions vary across the Philips dual range. Plan where hot drawers land and whether everyone cooking can read the icons without glasses and guesswork. Small daily friction compounds; choose controls your household will actually use."
    },
    {
      "h": "Coating, cleaning, owner complaints and alternatives",
      "p": "The small drawer is the cleaning complaint: tight space makes stuck-on bits harder to reach, so soak it sooner and use a soft sponge to protect the coating. Icon confusion is the other daily annoyance. Buy it for unequal meals and, on the right 5000 model, large-drawer steam. Skip it for equal batches, high-heat broiling or budget value. AF400UK suits equal family cooking, AF500UK suits MegaZone flexibility, Tower suits tight budgets. Verify model, cap, steam and price on the exact listing first."
    }
  ],
  "tower-t17088": [
    {
      "h": "Why it earns its rank",
      "p": "The Tower Vortx T17088 is the budget reality check in this guide: two 4.5L drawers, 9L total, Smart Finish and Match Cook, at prices seen from about £79 to £112 in December 2026 checks, with stock coming and going. That is less than half the AF400UK money for the same core idea: chips one side, chicken the other, finish together. You give up Ninja polish, proven coating life and easy replacement parts. For a first dual basket, a student house or a tight budget, that trade can be exactly right. Check live price and stock; budget listings move fast."
    },
    {
      "h": "Basket floor and real food fit",
      "p": "Two 4.5L drawers are honest family size for chips, wings and chicken pieces in a single layer. Tower claims feeding up to eight people; treat that as marketing for small portions, not eight hungry adults eating wings. A main plus side for four is the realistic sweet spot. Whole chicken in one narrow drawer is not the plan, and pizza means slices unless measured. Crowded chips steam here like everywhere else, so spread, shake halfway and cook in two batches via Match when the pile gets deep. Capacity per drawer beats the 9L headline."
    },
    {
      "h": "Heat, controls and sync in real use",
      "p": "Power claims conflict across listings, around 2,400–2,600W, so judge by cooking, not the badge: UK power is plentiful and both drawers hold timing better than USA models. Smart Finish syncs different foods to finish together and Match Cook copies settings across baskets, with 12 one-touch presets and individual drawer control. Presets are starting points, not promises; frozen chips brands differ and chicken thickness rules timing. Learn two or three manual settings you trust and ignore the rest. That habit beats preset hunting on every dual basket here."
    },
    {
      "h": "Counter, noise and daily living",
      "p": "Size is about 38.5cm wide, 35.5cm deep and 32.1cm tall in listings checked, so measure width, pull-out depth and cupboard height like any dual. It is a permanent worktop resident, not a cupboard appliance for most kitchens. Budget build means lighter plastics and a control panel that will not feel like a Ninja; daily life is fine if expectations match price. Warranty is one year standard, extendable when registered, so register it the day it arrives and keep the receipt. That free step is part of the value case."
    },
    {
      "h": "Coating, cleaning, complaints and alternatives",
      "p": "Hand-wash baskets, skip metal tools and abrasive pads, and soak stuck food instead of scrubbing; budget coatings punish rough cleaning first. Replacement baskets and long-term parts support are weaker than Ninja, which is the hidden cost if coating fails in year two. Stock and price volatility are the other complaints: out-of-stock listings and £79-to-£112 swings mean timing matters. Choose AF500UK for MegaZone, AF400UK for proven sealed drawers, Philips for unequal meals. Choose Tower when budget is the blocker and dual cooking tonight beats premium polish later."
    }
  ]
};

function ArticleImage({ alt, title, src, priority }: { alt: string; title: string; src?: string; priority?: boolean }) {
  return (
    <div className="article-image-placeholder" role="img" aria-label={alt} title={title}>
      {src ? (
        <img src={src} alt={alt} title={title} width={1200} height={800} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      ) : null}
      <span className="image-title">{title}</span>
      {!src ? <span>Real product photo to be added — no substitute image used.</span> : null}
    </div>
  );
}

function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="pros-cons pc-d3" aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', alignItems: 'start' }}>
      <section className="pros-box pc-d3-box" title="Pros — the good stuff" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✓</span><div style={{ minWidth: 0 }}><h4 style={{ color: '#15803d', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Pros</h4><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The good stuff</p></div><span title={`${pros.length} ${pros.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#16a34a', border: '1.5px solid #16a34a', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{pros.length} {pros.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#16a34a', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{pros.map((p) => <li key={p} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#16a34a', border: '2px solid #16a34a', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✓</span><span style={{ minWidth: 0 }}>{p}</span></li>)}</ul>
      </section>
      <section className="cons-box pc-d3-box" title="Cons — the trade-offs" style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '1rem', lineHeight: 1, flexShrink: 0, background: '#ffffff' }}>✕</span><div style={{ minWidth: 0 }}><h4 style={{ color: '#b91c1c', background: 'transparent', margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>Cons</h4><p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>The trade-offs</p></div><span title={`${cons.length} ${cons.length === 1 ? 'point' : 'points'}`} style={{ marginLeft: 'auto', color: '#dc2626', border: '1.5px solid #dc2626', borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, letterSpacing: '0.025rem', whiteSpace: 'nowrap', background: '#ffffff' }}>{cons.length} {cons.length === 1 ? 'point' : 'points'}</span></div>
        <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: '#dc2626', marginTop: '0.625rem' }} />
        <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>{cons.map((c) => <li key={c} style={{ listStyle: 'none', display: 'flex', gap: '0.625rem', alignItems: 'flex-start', padding: '0.5625rem 0', margin: 0, lineHeight: 1.55, fontSize: '0.96875rem' }}><span aria-hidden="true" style={{ color: '#dc2626', border: '2px solid #dc2626', borderRadius: '50%', width: '1.625rem', height: '1.625rem', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: '0.875rem', lineHeight: 1, flexShrink: 0, marginTop: '0.0625rem', background: '#ffffff' }}>✕</span><span style={{ minWidth: 0 }}>{c}</span></li>)}</ul>
      </section>
    </div>
  );
}

function PickSection({ pick }: { pick: Pick }) {
  return (
    <section id={pick.id} className="review-card" aria-label={`${pick.rank} ${pick.name} review`} title={`${pick.name} review — Best Dual Basket Air Fryer 2027`}>
      <div className="review-head">
        <span className="rank-big" aria-hidden>{pick.rank}</span>
        <div>
          <p className="top3-badge">{pick.badge}</p>
          <h3 className="article-h3" style={{ marginTop: 0 }}>{pick.name}</h3>
          <div className="score-bar-wrap"><ScoreBar score={pick.score} label="Our score" /></div>
        </div>
      </div>
      <ArticleImage src={pick.image} alt={pick.alt} title={pick.title} />
      {pick.verdict.map((para) => <p key={para.slice(0, 48)}>{para}</p>)}
      <p><strong>Buy this if</strong> {pick.buyIf}</p>
      <p><strong>Skip this if</strong> {pick.skipIf}</p>
      <ProsCons pros={pick.pros} cons={pick.cons} />
      {(deepSections[pick.id] ?? []).map((sec) => (
        <div key={sec.h}>
          <h4 className="article-h4">{sec.h} — {pick.name}</h4>
          <p>{sec.p}</p>
        </div>
      ))}
      <p>{pick.food}</p>
      <p>{pick.counter}</p>
      <p>{pick.clean}</p>
      <div style={{ overflowX: 'auto' }}>
        <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label={`${pick.name} specifications`}>
          <tbody>
            {pick.specs.map((s) => (
              <tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <AwardBuyBox
        name={pick.name}
        image={pick.image}
        imageAlt={pick.alt}
        badge={pick.badge}
        score={pick.score}
        summary={`Buy this if ${pick.buyIf}`}
        price={pick.price}
        priceLabel="Price · checked Dec 2026"
        href={pick.href}
        note={`${pick.priceNote} Affiliate link — we may earn a commission at no extra cost to you.`}
        reviewHref={pick.reviewHref}
        reviewLabel={pick.reviewLabel}
      />
    </section>
  );
}

const comparisonRows = [
  ['Ninja DZ901 (USA)', 'Sealed side-by-side', '2 × 5 qt', '10 qt', 'Wide ~17 in; pull-out + vent', '$199.99', 'Best overall equal baskets'],
  ['Cosori TwinFry (USA)', 'Divider, one drawer', '2 × 4.5 qt or 1 × 9 qt', '9 qt', 'Deep drawer ~19 in + vent', '$159.96', 'Whole chicken / flexibility'],
  ['Ninja SL401 (USA)', 'Stacked sealed', '2 × 5 qt', '10 qt', 'Narrow, ~20.8 D × 17.7 H in', '$209.95', 'Narrow counter'],
  ['Instant Vortex Dual (USA)', 'Sealed + windows', '2 × 4 qt', '8 qt', 'Smallest dual here', 'See price', 'Windows, small family'],
  ['Ninja DZ950 (USA)', 'Sealed + probe', '2 × 5 qt', '10 qt', 'Wide like DZ901', '$129.99 sale*', 'Thermometer / deal watch'],
  ['Ninja AF500UK (UK)', 'Divider / MegaZone', '2 × 5.2L or 1 × 10.4L', '10.4L', 'Wide + deep pull-out', '£189', 'Best UK value'],
  ['Ninja AF400UK (UK)', 'Sealed side-by-side', '2 × 4.75L', '9.5L', '41.5cm W, ~56cm pull-out', '£239.99', 'Proven sealed drawers'],
  ['Ninja SL400UK (UK)', 'Stacked sealed', '2 × 4.75L', '9.5L', '47cm D × 38.5cm H', '£229–£269.99', 'Narrow UK worktop'],
  ['Philips NA352 / 5000 (UK)', 'Unequal drawers', 'About 6L + 3L', 'About 9L', 'Measure exact model', 'See price', 'Main plus small side'],
  ['Tower Vortx T17088 (UK)', 'Sealed side-by-side', '2 × 4.5L', '9L', 'About 38.5cm W', '£79–£112', 'Best budget UK'],
];

export default function BestDualBasketAirFryerPage() {
  const allPicks = [...usaPicks, ...ukPicks];
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Dual Basket Air Fryer 2027 — Top Picks Ranked',
    itemListElement: allPicks.map((pick, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: pick.name,
        description: `${pick.badge}. ${pick.buyIf}`,
        url: `https://airfryersbuy.com/best-dual-basket-air-fryer#${pick.id}`,
        review: {
          '@type': 'Review',
          reviewRating: { '@type': 'Rating', ratingValue: pick.score, bestRating: 10 },
          author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
          reviewBody: pick.verdict[0],
        },
      },
    })),
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
      { '@type': 'ListItem', position: 2, name: 'Best Dual Basket Air Fryer 2027', item: 'https://airfryersbuy.com/best-dual-basket-air-fryer' },
    ],
  };
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Dual Basket Air Fryer 2027: DZ901 vs TwinFry vs DoubleStack',
    description: metadata.description,
    author: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    publisher: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    datePublished: '2026-12-22',
    dateModified: '2026-12-23',
    mainEntityOfPage: 'https://airfryersbuy.com/best-dual-basket-air-fryer',
  };

  return (
    <article className="article mx-auto max-w-4xl px-4 py-10" aria-label="Best Dual Basket Air Fryer 2027">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Best Dual Basket Air Fryer 2027' }]} />
      <p className="eyebrow mt-6 text-accent">USA first · UK dual-zone section · 10 detailed picks · Prices checked 22 Dec 2026 · Updated 23 Dec 2026</p>
      <h1 className="display mt-3 text-4xl leading-none sm:text-6xl">Best Dual Basket Air Fryer 2027 — Two Baskets, One Finish Time</h1>

      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        Which dual basket air fryer should you buy in 2027, and will two baskets actually
        cook your family dinner better than one big basket? Start with the size of each basket: a 10-qt dual usually means two separate 5-qt baskets, not one 10-qt cooking space. We compared current USA and UK models by basket size, whole-chicken fit, counter space with the drawer open, sync cooking, coating, cleaning, and prices checked on 22 Dec 2026.
      </p>
      <p>
        Short answer: USA buyers buy the <strong>Ninja DZ901 at $199.99</strong> for equal
        sealed baskets, the <strong>Cosori TwinFry at $159.96</strong> for divider
        flexibility and whole chicken, or the <strong>Ninja DoubleStack SL401 at
        $209.95</strong> for a narrow counter. UK buyers start with the{' '}
        <strong>AF500UK FlexDrawer at £189</strong>. If the DZ950 is still $129.99, as seen on 22 Dec 2026, it becomes the best USA value here; at its normal premium price, most buyers should choose the DZ901 or TwinFry.
      </p>
      <AffiliateNote />

      <ArticleImage
        priority
        src="/images/best-dual-basket-air-fryer/best-dual-basket-air-fryer-featured.webp"
        alt="Best dual basket air fryer 2027 Ninja DZ901 vs Cosori TwinFry vs Ninja DoubleStack"
        title="Best Dual Basket Air Fryer 2027 — DZ901 vs TwinFry vs DoubleStack"
      />
      <p className="text-sm text-neutral-500">
        Prices checked 22 Dec 2026 and dated in every pick. Amazon prices move — recheck
        the exact model and seller before you buy.
      </p>

      <div className="verdict-box" aria-label="Verdict">
        <h2 className="article-h3" style={{ marginTop: 0 }} title="The verdict — buy by layout, not quarts">The verdict — buy by layout, not quarts</h2>
        <p>
          <strong>Equal sealed baskets:</strong> DZ901. <strong>Divider and whole
          chicken:</strong> TwinFry in the USA, AF500UK in the UK. <strong>Narrow
          counter:</strong> DoubleStack SL401 or SL400UK, if depth and height fit.{' '}
          <strong>Windows and smaller portions:</strong> Instant Vortex Dual.{' '}
          <strong>Probe thermometer:</strong> DZ950, especially if the sale price lives. <strong>Unequal meals:</strong> Philips. <strong>Tight UK budget:</strong> Tower T17088.
          Check the model number carefully: older DZ201 and DZ401 listings still appear in some guides and retailer results.
        </p>
      </div>

      <h2 className="article-h2" id="top-3-picks" title="Top 3 Shortlist — then all 10 detailed picks">Top 3 Shortlist — then all 10 detailed picks</h2>
      <p className="top3-sub">These are the three main USA layouts. Full reviews of five USA and five UK models follow.</p>
      <div className="top3-grid">
        {usaPicks.slice(0, 3).map((pick, i) => (
          <div key={pick.id} className={`top3-card${i === 0 ? ' winner' : ''}`}>
            <div className="top3-head">
              <span className="top3-rank" title="Ranked pick — our score is on the right">Ranked #{i + 1}</span>
              <span className="top3-head-score" aria-label={`Our score ${pick.score.toFixed(1)} out of 10`}>{pick.score.toFixed(1)}/10</span>
            </div>
            {pick.image ? (
              <img className="top3-image" src={pick.image} alt={pick.alt} title={pick.title} width={1200} height={800} loading="lazy" />
            ) : (
              <div className="top3-image article-image-placeholder" role="img" aria-label={pick.alt} title={pick.title}>
                <span className="image-title">{pick.title}</span>
              </div>
            )}
            <p className="top3-badge">{pick.badge}</p>
            <h3 className="top3-title">{pick.name}</h3>
            <div className="top3-chips">
              <span>Dual basket</span>
              <span>USA</span>
              <span>Checked Dec 2026</span>
            </div>
            <p className="top3-why"><strong>Buy this if</strong> {pick.buyIf}</p>
            <p className="top3-skip"><strong>Skip this if</strong> {pick.skipIf}</p>
            <div className="top3-foot">
              <p className="top3-price">{pick.price}</p>
              <div className="top3-buy"><BuyButton href={pick.href} label="Check Price on Amazon" title={`Check the current Amazon price for ${pick.name} — opens Amazon in a new tab (affiliate link)`} /></div>
            </div>
            <Link className="top3-review-link" href={`#${pick.id}`}>Read the full review →</Link>
          </div>
        ))}
      </div>
      <p>
        Cooking for four specifically? Our{' '}
        <Link href="/best-air-fryer-for-family-of-4" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Air Fryer for a Family of 4</Link>{' '}
        guide ranks household size first. This page ranks dual-basket layout first. Ninja
        loyalists should also see{' '}
        <Link href="/best-ninja-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Ninja Air Fryer</Link>,
        and budget buyers should compare{' '}
        <Link href="/best-budget-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Budget Air Fryer</Link>{' '}
        before paying dual-basket money.
      </p>

      <nav className="toc" aria-label="In this article">
        <h2 className="article-h4" style={{ marginTop: 0 }} title="In this article">In this article</h2>
        <ol>
          <li><Link href="#how-we-ranked">How we ranked them — and what we did not test</Link></li>
          <li><Link href="#comparison-table">Comparison table — per-basket size and footprint</Link></li>
          <li><Link href="#layouts">Sealed vs divider vs stacked vs unequal</Link></li>
          <li><Link href="#whole-chicken">Whole-chicken truth table</Link></li>
          <li><Link href="#usa-picks">USA picks in detail — 5 models: DZ901, TwinFry, SL401, Instant Dual, DZ950</Link></li>
          <li><Link href="#uk-picks">UK dual-zone picks in detail — 5 models: AF500UK, AF400UK, SL400UK, Philips, Tower T17088</Link></li>
          <li><Link href="#power-split">USA power split — why both baskets cook slower</Link></li>
          <li><Link href="#coating-cleaning">Coating, PFAS wording and cleaning</Link></li>
          <li><Link href="#counter-measure">Measure your counter the right way</Link></li>
          <li><Link href="#retired-models">Retired models and what not to buy</Link></li>
          <li><Link href="#faq">FAQ</Link>, <Link href="#final-verdict">final verdict</Link>, <Link href="#sources">sources and method</Link></li>
        </ol>
      </nav>

      <h2 className="article-h2" id="how-we-ranked" title="How we ranked them — and what we did not test">How we ranked them — and what we did not test</h2>
      <div className="honesty-box">
        <p>
          <strong>Honest method:</strong> we did not lab-test these fryers and we do not
          claim hands-on testing we did not do. Rankings use manufacturer specifications
          and manuals, dated price and ASIN checks on 22 Dec 2026, competitor and SERP
          checks, hands-on tester reports, and owner evidence from reviews and forums —
          including why fixes worked, why they failed, and which complaints repeat.
          Scores are editorial judgments based on that evidence. They are not lab measurements, and a 0.1-point difference should not decide your purchase. Where we could not verify a price, ASIN, or photo, we say so and link to a retailer search instead of guessing a product page.
        </p>
      </div>
      <p>
        We ranked by five buyer questions. One: how much food fits in each basket in a
        single layer? Two: does the layout match your meals — sealed, divider, stacked or
        unequal? Three: does it fit your counter with drawers open and vents clear? Four:
        what breaks, peels, fogs or annoys owners after the first month? Five: is the
        dated price fair for the current model, not a retired one? A dual basket that
        wins on quarts and fails your counter or your chicken is a bad buy.
      </p>

      <h2 className="article-h2" id="comparison-table" title="Comparison table — per-basket size and footprint">Comparison table — per-basket size and footprint</h2>
      <p>
        Read the per-basket column first. Total quarts only matter after each side fits
        your food. The footprint column flags the main space problem for each model. It does not replace measuring drawer pull-out, cabinet height, and rear vent clearance in your own kitchen.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Best dual basket air fryer comparison table">
          <thead>
            <tr><th>Model</th><th>Layout</th><th>Per basket</th><th>Total</th><th>Footprint trap</th><th>Price checked 22 Dec 2026</th><th>Best for</th></tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>* DZ950 sale price was volatile on 22 Dec 2026. If it is gone, judge it as a premium model, not a bargain.</p>

      <h2 className="article-h2" id="layouts" title="Sealed vs divider vs stacked vs unequal">Sealed vs divider vs stacked vs unequal</h2>
      <h3 className="article-h3" title="Sealed side-by-side — true independence">Sealed side-by-side — true independence</h3>
      <p>
        DZ901, DZ950 and AF400UK give each food its own drawer, heater and grease. Open
        one side and the other keeps cooking. Wash only the drawer you used. This is the
        best layout for main-plus-side weeknights and the easiest clean. The cost is
        width and narrow baskets: no whole chicken, no wide tray, flat items must fit a
        5-qt or 4.75L floor.
      </p>
      <h3 className="article-h3" title="Divider — flexibility with shared-drawer compromises">Divider — flexibility with shared-drawer compromises</h3>
      <p>
        TwinFry and AF500UK split one huge drawer. Divider in: two zones. Divider out:
        one big basket for chicken, joint or traybake. That flexibility is real and, for
        many families, decisive. So are the compromises: opening pauses both zones, heat
        and grease can creep under the divider, extreme temperature splits are unwise,
        and cleaning means washing the whole drawer and storing the divider.
      </p>
      <h3 className="article-h3" title="Stacked — narrow width, deep and tall">Stacked — narrow width, deep and tall</h3>
      <p>
        DoubleStack SL401 and SL400UK keep sealed drawers and save width. They spend
        depth and height instead, and rear heat can brown the back faster. Buy stacked
        for a narrow counter with headroom. Do not buy it for a shallow counter or low
        cabinets and hope.
      </p>
      <h3 className="article-h3" title="Unequal baskets — main plus small side">Unequal baskets — main plus small side</h3>
      <p>
        Philips dual models split about 6L plus 3L. That is smarter than equal baskets
        if dinner is usually one main and one small side, and the big drawer fits about a
        1.2kg chicken. Expert Reviews ranked a Philips 5000 Series dual model first in its UK test. We rank Philips lower here because the exact model, price, and ASIN were not verified, some versions stop at 200°C (392°F), and the small drawer is harder to clean. Steam in the large drawer may still make it the right choice if you cook a main and a small side. Search the exact Philips model name and verify voltage, seller and
        price before buying.
      </p>
      <div>
        <ArticleImage src="/images/best-dual-basket-air-fryer/philips-na352-dual-basket.webp" alt="Philips NA352 3000 Series dual basket air fryer with unequal 6L and 3L drawers" title="Philips NA352 Dual Basket Air Fryer — Unequal Drawer Pick" />
        <BuyButton href="https://www.amazon.co.uk/s?k=Philips+5000+Series+Dual+Basket+Air+Fryer+Steam&tag=pcexplorers-20" label="Check Philips Dual Price on Amazon" />
      </div>

      <h2 className="article-h2" id="whole-chicken" title="Whole-chicken truth table">Whole-chicken truth table</h2>
      <div style={{ overflowX: 'auto' }}>
        <table title="Specifications, capacity, power and electricity cost for this air fryer" className="article-table" aria-label="Whole chicken fit by dual basket model">
          <thead><tr><th>Model</th><th>Whole chicken?</th><th>Why</th></tr></thead>
          <tbody>
            <tr><th scope="row">Ninja DZ901 / DZ950</th><td>No</td><td>Two narrow 5-qt baskets; shape fails before quarts help.</td></tr>
            <tr><th scope="row">Cosori TwinFry</th><td>Yes, about 4 lb</td><td>Divider out makes one 9-qt space.</td></tr>
            <tr><th scope="row">Ninja DoubleStack SL401 / SL400UK</th><td>Disputed</td><td>Maker claims conflict with tester reports; pieces are safer.</td></tr>
            <tr><th scope="row">Instant Vortex Dual</th><td>No</td><td>2 × 4 qt is too small per side.</td></tr>
            <tr><th scope="row">Ninja AF500UK</th><td>Yes, large bird</td><td>MegaZone is built for chicken and joints.</td></tr>
            <tr><th scope="row">Ninja AF400UK</th><td>Disputed in one drawer</td><td>One tester fit a bird, others say pieces; do not rely on it.</td></tr>
            <tr><th scope="row">Philips unequal dual</th><td>Yes, about 1.2kg</td><td>Big drawer is shaped for a small chicken.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        If whole chicken is a weekly meal, buy divider or unequal. If it is a twice-a-year
        idea, buy sealed baskets and cook chicken pieces better the other fifty weeks.
      </p>

      <h2 className="article-h2" id="usa-picks" title="USA picks in detail — 5 detailed reviews">USA picks in detail — 5 detailed reviews</h2>
      <p>
        USA wording is dual basket. Prices below were checked 22 Dec 2026. Direct Amazon
        links use verified ASINs only; unverified models use tagged search links.
      </p>
      {usaPicks.map((pick) => <PickSection key={pick.id} pick={pick} />)}

      <h2 className="article-h2" id="uk-picks" title="UK dual-zone picks in detail — 5 detailed reviews">UK dual-zone picks in detail — 5 detailed reviews</h2>
      <p>
        UK wording is dual zone or dual drawer. UK 2,470W models are less constrained
        when both zones run than USA 120V models. Prices checked 22 Dec 2026; verify
        exact model names, especially AF400UK versus DZ400UK successor wording.
      </p>
      {ukPicks.map((pick) => <PickSection key={pick.id} pick={pick} />)}

      <h2 className="article-h2" id="power-split" title="USA power split — why both baskets cook slower">USA power split — why both baskets cook slower</h2>
      <p>
        This is the dual-basket fact most roundups skip. A USA kitchen circuit limits
        total draw, so a dual basket around 1,650–1,750W splits that power across two
        zones. One basket alone can cook close to single-basket speed. When both baskets are full, cooking and browning can take longer than package or recipe times suggest. Owners who
        understand this add time, shake halfway and avoid crowding. Owners who do not
        call the fryer underpowered.
      </p>
      <p>
        Sync does not fix power. Sync only delays the shorter cook so both sides finish
        together. It cannot make fries in a full second basket crisp as fast as fries
        alone. UK buyers get an easier deal: AF500UK, AF400UK and SL400UK draw 2,470W,
        so both-zone cooking is less constrained, though crowding still steams food.
      </p>
      <div className="callout">
        <p>
          <strong>Buyer rule:</strong> if your normal dinner fills both baskets to the
          brim every night, buy the biggest per-basket floor you can fit, cook in a
          single layer, and budget extra minutes. If that sounds miserable, a large
          single basket or oven-style fryer may suit you better than any dual.
        </p>
      </div>

      <h2 className="article-h2" id="coating-cleaning" title="Coating, PFAS wording and cleaning">Coating, PFAS wording and cleaning</h2>
      <p>
        Coating claims need exact words. Cosori markets TwinFry as PFAS-free ceramic.
        That is a maker claim we report as a maker claim; we did not chemically test it.
        Ninja and Instant do not give the same clear PFAS-free promise for these dual
        models in the sources checked, so do not buy them believing a roundup upgraded
        their coating. Ceramic can scratch. Nonstick can peel. Metal utensils, abrasive
        pads and aerosol sprays shorten every coating’s life.
      </p>
      <p>
        Owner evidence is blunt: Ninja DualZone coating peeling repeats across models,
        including some hand-wash-only owners, while other owners run baskets for years
        without trouble. Dishwasher heat and detergent accelerate wear, but they are not
        the sole cause, and honest advice should not blame every owner. Hand-wash,
        soak instead of scrubbing, dry fully, and replace flaking baskets or crisper
        plates. If the coating is flaking, stop using that basket or plate and follow the manufacturer’s replacement guidance.
      </p>
      <p>
        Cleaning by layout: sealed drawers are easiest because you wash only what you
        used and each drawer fits a sink. Divider models are hardest because one giant
        drawer must be washed whole and may not fit your sink or dishwasher. Stacked
        models add racks. Window models add glass that greases and fogs. Before buying,
        picture the dirtiest Sunday roast clean-up, not the first fries.
      </p>

      <h2 className="article-h2" id="counter-measure" title="Measure your counter the right way">Measure your counter the right way</h2>
      <ol>
        <li><strong>Width:</strong> tape the body width where it will live, including handles.</li>
        <li><strong>Depth open:</strong> add full drawer pull-out plus room for your hands and a hot basket.</li>
        <li><strong>Height:</strong> measure under cabinets with the top drawer or lid path clear.</li>
        <li><strong>Vent room:</strong> leave rear and side clearance the manual asks for; do not cook flush to a wall.</li>
        <li><strong>Sink fit:</strong> measure your sink against the largest drawer, especially divider models.</li>
        <li><strong>Weight:</strong> 19–25 lb duals are permanent residents. If you must lift it into a cupboard daily, buy smaller.</li>
      </ol>
      <p>
        Check width, open depth, cabinet height, vent clearance, and sink size before ordering. A fryer that blocks a cupboard or cannot be washed easily will be frustrating even if it cooks well.
      </p>

      <h2 className="article-h2" id="retired-models" title="Retired models and what not to buy">Retired models and what not to buy</h2>
      <p>
        Do not pay current money for retired answers. Rival guides still lead with Ninja
        DZ201 and DZ401 picks, stale prices and borrowed ratings. The DZ201’s huge
        ratings record does not belong to the DZ901. The DZ401’s 450°F broil does not
        belong to the DZ901 either. Model numbers are not decoration — check DZ901,
        DZ950, SL401, AF500UK, AF400UK or SL400UK on the exact listing, check the
        seller, and check voltage for your country.
      </p>
      <div className="mistakes-box">
        <p>
          <strong>Safety warning:</strong> PowerXL DUAF-10 and DUAF-005 dual-basket
          models were recalled — about 319,000 units — for connector breakage and burn
          hazard, with injury reports. Do not buy them new, used or “open box.” The
          Cosori 2023 recall covers older models, not the TwinFry. No Ninja, Instant or
          Philips basket-air-fryer recall was found in December 2026 checks, but recall
          status is dated information — check the maker and regulator before buying any
          used unit.
        </p>
      </div>
      <p>
        Also skip no-name double-basket listings with no manual, no warranty address and
        no replacement baskets. A dual basket has two heaters, two fans and coatings
        that wear. If you cannot buy a replacement basket or crisper plate, the cheap
        price is the whole product life.
      </p>

      <h2 className="article-h2" id="running-cost" title="Running cost — batches matter more than watts">Running cost — batches matter more than watts</h2>
      <p>
        A dual basket does not automatically cost double to run. It costs what the food
        needs: two zones finishing one dinner in one cook can use less total energy and
        far less time than a single basket cooking in shifts. Crowding is the waste —
        steamed food needs extra minutes, reheating and sometimes a second cook. Cook in
        a single layer, shake once or twice, and use sync so food is not held hot while
        the other side catches up.
      </p>
      <p>
        New to air frying or choosing size? Read{' '}
        <Link href="/how-to-use-an-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">How to Use an Air Fryer</Link>{' '}
        and the{' '}
        <Link href="/buying-guide" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Air Fryer Buying Guide</Link>{' '}
        before ordering. USA buyers comparing all layouts should see{' '}
        <Link href="/best-air-fryers-usa" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Air Fryer USA 2027</Link>;
        UK buyers should compare{' '}
        <Link href="/best-air-fryers-uk" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Air Fryer UK 2027</Link>.
      </p>

      <h2 className="article-h2" id="how-to-buy" title="How to buy — model-number traps">How to buy — model-number traps</h2>
      <ul>
        <li><strong>DZ901 is not DZ401:</strong> current model, 400°F max, thin ratings base.</li>
        <li><strong>DZ950 sale check:</strong> if $129.99 is live, it may be the best buy; if not, compare premium price honestly.</li>
        <li><strong>TwinFry country trap:</strong> USA TwinFry 9-Qt is not the UK TwinFry Dual Blaze 10L.</li>
        <li><strong>Instant variant trap:</strong> USA Dual, UK Dual 7.6L and VersaZone divider are different products.</li>
        <li><strong>AF400UK successor wording:</strong> check AF400UK versus DZ400UK on the listing.</li>
        <li><strong>AF500UK ASIN conflict:</strong> verify exact listing and seller; we use search link, not a guessed ASIN.</li>
        <li><strong>Voltage:</strong> USA 120V and UK 240V models are not interchangeable bargains.</li>
      </ul>

      <h2 className="article-h2" id="faq">FAQ</h2>
      <Faq items={faqs} />

      <h2 className="article-h2" id="final-verdict" title="Final verdict">Final verdict</h2>
      <div className="verdict-box">
        <p>
          Buy the <strong>Ninja DZ901</strong> if you want the best equal sealed baskets
          in the USA. Buy the <strong>Cosori TwinFry</strong> if whole chicken and one
          big tray matter more than independence. Buy the{' '}
          <strong>DoubleStack</strong> only after depth and height measurements pass.
          Buy the <strong>Instant Dual</strong> for windows and smaller portions. Grab
          the <strong>DZ950</strong> if its sale price is live. In the UK, buy the{' '}
          <strong>AF500UK</strong> for value and flexibility, the{' '}
          <strong>AF400UK</strong> for proven sealed drawers, or the{' '}
          <strong>SL400UK</strong> for narrow worktops. Measure per-basket food fit and
          counter pull-out first — that is how a dual basket becomes the best purchase
          in your kitchen instead of the biggest regret on your counter.
        </p>
      </div>

      <h2 className="article-h2" id="sources" title="Sources and method">Sources and method</h2>
      <p>
        Research checked 22 Dec 2026: manufacturer specifications and manuals for Ninja,
        Cosori, Instant and Philips models; dated Amazon and maker price checks;
        competitor dual-basket guides in the USA and UK; hands-on tester reports
        including Mumsnet, Expert Reviews, TechRadar and Ideal Home summaries; owner
        evidence from reviews and forums; recall checks for PowerXL and Cosori. YouTube
        descriptions and chapters were checked where accessible; transcripts and
        comments were not reliably accessible and are not claimed as watched. Direct
        Reddit and Amazon Q&amp;A pages were not reliably accessible, so no quotes or
        testimonials were invented.
      </p>
      <p>
        Before buying, recheck the DZ950 sale price; TwinFry and SL400UK seller and price; Instant and Philips model, voltage, and ASIN; SL401 dimensions; and the exact AF500UK listing. Real HD product photos are used for every model shown — DZ901, TwinFry, DoubleStack SL401, Instant Vortex Dual, DZ950, AF500UK, AF400UK, SL400UK and Philips NA352. No AI lookalikes and no substitute model photos are used.
      </p>
      <p>
        More buying help:{' '}
        <Link href="/best-air-fryer-for-family-of-4" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Family of 4 guide</Link>{' · '}
        <Link href="/best-ninja-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Ninja guide</Link>{' · '}
        <Link href="/best-budget-air-fryer" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Budget guide</Link>{' · '}
        <Link href="/compare" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Compare air fryers</Link>{' · '}
        <Link href="/how-we-test" className="font-bold text-ink underline underline-offset-4 hover:text-accent">How we test and rank</Link>
      </p>
      <AffiliateNote />
    </article>
  );
}
