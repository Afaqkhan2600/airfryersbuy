import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { Breadcrumbs, AffiliateNote, AwardBuyBox } from '@/components/ui';
import { Faq } from '@/components/Faq';
import './article.css';

export const metadata: Metadata = siteMetadata({
  title: 'Ninja vs Cosori Air Fryer 2027: Which One Is Better?',
  description:
    'Ninja vs Cosori air fryer 2027: 4 clear battles, 8 models, winner by need, scorecard margins, cooking times, electricity cost and dated US prices.',
  path: '/ninja-vs-cosori-air-fryer',
  ogImage: 'https://airfryersbuy.com/images/ninja-vs-cosori-air-fryer/ninja-vs-cosori-featured.webp',
  keywords: [
    'ninja vs cosori air fryer',
    'cosori vs ninja air fryer',
    'ninja vs cosori which is better',
    'cosori turboblaze vs ninja af181',
    'ninja dualzone vs cosori twinfry',
    'ninja crispi pro vs cosori iconic',
    'cosori pro le vs ninja af101',
    'best ninja or cosori air fryer 2027',
  ],
});

const faqs = [
  {
    q: 'Ninja vs Cosori: which air fryer is better overall?',
    a: 'For most homes with one basket, Cosori. The Cosori TurboBlaze 6-qt at $89.99 (Dark Gray, checked 23 Dec 2026) gives you a wider flat cooking floor, 90–450°F on every function, five fan speeds and quieter cooking than the Ninja AF181 at $119.99. For two foods cooking at the same time, Ninja. The DualZone DZ901 has two truly separate drawers with their own heaters, which no Cosori divider can copy. For glass with no basket coating, Ninja again, because Cosori sells no true glass model in the USA. That split — Cosori for one basket, Ninja for dual and glass — is the whole answer. The four battles in this guide prove it category by category.',
  },
  {
    q: 'Is Cosori better than Ninja for a family of 4?',
    a: 'It depends what dinner looks like. If your family eats one food at a time — a big batch of wings, salmon fillets in one layer, a tray of vegetables — the Cosori TurboBlaze 6-qt or the TwinFry 9-qt with its divider removed gives you more usable flat space per dollar. If dinner is a main plus a side finishing together, like chicken in one drawer and fries in the other, the Ninja DZ901 10-qt wins because each 5-qt drawer has its own heater, fan and timer. Families who cook two foods nightly should buy Ninja. Families who cook one big batch should buy Cosori.',
  },
  {
    q: 'Which is quieter, Ninja or Cosori?',
    a: 'Cosori, clearly. The TurboBlaze uses a DC motor with five fan speeds, and Cosori claims under 53 dB even at the top speed. Independent measurement put it higher, around 68 dB at full fan, so treat the maker number as optimistic — but owners rarely complain about Cosori noise. Ninja is the opposite: loudness is one of the most repeated owner complaints, beeps on several models cannot be turned off, and dual-basket Ninjas run two fans at once. In an open-plan kitchen, or cooking while a baby sleeps, buy Cosori. In a closed kitchen where noise does not matter, ignore this point.',
  },
  {
    q: 'Does Cosori make a glass air fryer?',
    a: 'No. Cosori sells no true glass-basket air fryer in its US lineup. Its closest answer is the Iconic 6.5-qt at $249 (checked 23 Dec 2026): a stainless-steel body with a ceramic-coated basket and plate that Cosori says is PFAS-free. Ceramic is still a coating. If you want food cooking in glass with no coating on the vessel, buy the Ninja Crispi Pro AS101. Any guide that lists a Cosori as a glass air fryer is wrong, and this guide will never pretend ceramic and glass are the same thing.',
  },
  {
    q: 'Which brand has better warranty, Ninja or Cosori?',
    a: 'Cosori on paper: a 2-year limited warranty against Ninja at 1 year in the USA, and Ninja can charge a $20.95 fee to ship a repaired or replacement unit back. Two honest warnings. First, Cosori warranty wording has carried a California-residents label in one policy version, so confirm your state is covered when you register. Second, neither warranty treats the basket coating as a defect forever — baskets and plates are wearable parts. Register whichever you buy, keep the order number, and budget for a replacement basket in year two or three of heavy use.',
  },
  {
    q: 'Do Ninja and Cosori coatings peel?',
    a: 'Yes, both brands get this complaint, and it is the number one long-term complaint for each. Cosori Pro LE owners report peeling after light use in some cases. Ninja DZ201 and AF181 owners report chipping, bubbling and rust around rivets, sometimes after hand-washing only. The brand matters less than your habits: hand-wash with a soft sponge even though both say dishwasher-safe, use silicone or wood utensils, skip aerosol sprays that bake on, and replace a flaking basket instead of cooking on exposed metal. If coating worry decides your purchase, skip both baskets and buy the glass Ninja Crispi Pro.',
  },
  {
    q: 'Is the Cosori TurboBlaze really PFAS-free?',
    a: 'Check the exact unit before you trust the label. Cosori markets the TurboBlaze basket and crisper plate as PFAS-free ceramic. But a California disclosure listed two SKUs under the same CAF-DC601-KUS model number — one with PTFE, one without — and test units sent to reviewers were disclosed as PTFE before a later switch to ceramic. There is no shopper-visible marker we could verify. Read the exact listing and box wording, and ask Cosori if it matters to you. The same care applies to Ninja: newer AF181 units have a clearer no-PTFE disclosure than older ones. Model number alone is not proof for either brand.',
  },
  {
    q: 'How much electricity do Ninja and Cosori air fryers use?',
    a: 'Almost the same, so do not let watts decide this purchase. At the US average 18.64¢ per kWh (EIA, October 2026), a 20-minute cook at full rated power costs about 9.3¢ in the 1,500W Cosori Pro LE, 10.7¢ in the 1,725W TurboBlaze and 10.9¢ in the 1,750W Ninja AF181. Real elements cycle on and off, so your true cost is lower. The gap between the cheapest and thirstiest model here is roughly $3–$6 a year at heavy use. Batches cost more than watts: a small fryer that needs two rounds uses more time and electricity than a bigger one that finishes dinner once.',
  },
  {
    q: 'How long do chicken wings take in Ninja vs Cosori?',
    a: 'About the same, because load matters more than brand. Fresh wings, about 2 lb in one layer at 390–400°F, take 18–24 minutes in a large single basket like the TurboBlaze or AF181, shaken halfway. In a dual basket with both sides full, plan 20–26 minutes because power is shared. Frozen wings need 26–32 minutes in a large single basket. Ninja Max Crisp at 450°F crisps frozen skin fastest; Cosori gives wings more flat room so they brown more evenly. Either way, wings are done at 165°F inside — use a thermometer, not the timer.',
  },
  {
    q: 'Should I buy the Ninja DZ901 or wait for a DZ950 deal?',
    a: 'The DZ950 is the same dual-drawer idea with a built-in food thermometer. Its price moved between $129.99 and $219.99 during December 2026 depending on date and color, while the DZ901 held at $199.99 in maker-store checks. If a verified DZ950 deal near $129.99 is live when you read this, it undercuts the DZ901 and the TwinFry and becomes the family value pick — check the exact model, color and seller first. If the DZ950 is back near $219.99, buy the DZ901 for the drawers or the TwinFry for one huge basket. Never pay a deal price for the wrong model code.',
  },
  {
    q: 'Were Ninja or Cosori air fryers recalled?',
    a: 'Cosori recalled older models in February 2023 — about 2 million US units of 3.7-qt and 5.8-qt models sold from 2018 to 2022, including CP158-AF and CS158-AF families, over a wire connection that could overheat. The TurboBlaze, TwinFry, Pro LE and Iconic in this guide are not on that recall list. If you buy a used Cosori, check the model number on the base label before you plug it in. Ninja has no basket air fryer recall in the checks behind this guide; the big 2025 SharkNinja recall was a Foodi pressure-cooker lid, not an air fryer. Do not let either headline scare you away from the wrong model.',
  },
  {
    q: 'Which Ninja vs Cosori model should a beginner buy first?',
    a: 'Start with your dinner, not the brand. One basket for most meals: Cosori TurboBlaze 6-qt, $89.99 in Dark Gray at the last check — simple presets, wide temperature range, quiet. Frozen fries and nuggets every day with the simplest buttons: Ninja AF181, $119.99. Main plus side together: Ninja DZ901, $199.99. Small kitchen or cooking for one or two: Cosori Pro LE 5-qt, $89.99 — though at the same price the TurboBlaze is better value if it fits your counter. Strict no-coating: Ninja Crispi Pro, from $249.99 by color. Measure your counter depth and cabinet height before any of them.',
  },
];

type Candidate = {
  id: string;
  brand: 'Cosori' | 'Ninja';
  name: string;
  short: string;
  badge: string;
  score: number;
  price: string;
  priceLabel: string;
  priceNote: string;
  href: string;
  image: string;
  alt: string;
  role: string;
  facts: string[];
  watch: string;
  summary: string;
  verdict: string[];
  buyIf: string;
  skipIf: string;
  pros: string[];
  cons: string[];
  sections: { h: string; p: string }[];
  watts: number;
  howTo: string[];
  specs: { label: string; value: string }[];
  reviewHref?: string;
  reviewLabel?: string;
};

type Battle = {
  n: number;
  id: string;
  category: string;
  question: string;
  cosori: Candidate;
  ninja: Candidate;
  winnerBrand: 'Cosori' | 'Ninja';
  winnerReason: string;
  runnerReason: string;
  proof: { test: string; cosori: string; ninja: string; winner: string }[];
  cooking: { food: string; temp: string; time: string; note: string }[];
  nextLabel?: string;
};

const search = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=pcexplorers-20`;

const battles: Battle[] = [
  {
    n: 1, id: 'battle-1-single-basket', category: 'Single Basket',
    question: 'Which one basket is better for most homes?',
    winnerBrand: 'Cosori',
    winnerReason: 'Buy this one if you want one basket for most meals. More usable flat floor, a wider temperature range, quieter cooking and $30 less at the prices checked.',
    runnerReason: 'The Ninja AF181 still wins its buyer if frozen food is daily food and you want the simplest buttons. Losing Battle 1 does not make it a bad air fryer.',
    proof: [
      { test: 'Everyday cooking, one flat layer', cosori: '9.2/10 — wider square floor, food sits flat', ninja: '8.7/10 — extra volume, less flat floor', winner: '✓ Winner: Cosori +0.5' },
      { test: 'Frozen crisp speed', cosori: '8.8/10 — 450°F on any function', ninja: '9.3/10 — fixed 450°F Max Crisp specialist', winner: '✓ Winner: Ninja +0.5' },
      { test: 'Temperature range', cosori: '90–450°F, proof and dehydrate included', ninja: '450°F Max Crisp only, 400°F ceiling otherwise', winner: '✓ Winner: Cosori' },
      { test: 'Quiet kitchen', cosori: 'Five fan speeds, owners rarely complain', ninja: 'Loud fan and beeps are top complaints', winner: '✓ Winner: Cosori' },
      { test: 'Value at checked prices', cosori: '$89.99 Dark Gray checked 23 Dec 2026', ninja: '$119.99 sale checked 23 Dec 2026', winner: '✓ Winner: Cosori saves $30' },
    ],
    cooking: [
      { food: 'Chicken wings, fresh, about 2 lb', temp: '390–400°F', time: '18–24 min', note: 'One layer, shake halfway. Cosori floor fits more wings flat; Ninja crisps skin faster.' },
      { food: 'Frozen fries, thin-cut', temp: '400–450°F', time: '11–15 min', note: 'Ninja Max Crisp is built for this. Watch closely at 450°F in either brand.' },
      { food: 'Salmon fillet, 1 inch thick', temp: '380–400°F', time: '7–10 min', note: 'Skin-side down. Done at 145°F inside. Cosori low fan is gentler; Ninja holds temperature steadier.' },
      { food: 'Broccoli, asparagus, green beans', temp: '375–400°F', time: '6–9 min', note: 'Light oil, shake halfway. Crowding makes vegetables steam instead of crisp.' },
      { food: 'Frozen nuggets and tenders', temp: '390–400°F', time: '8–10 min', note: 'Flip halfway. Package directions beat any chart.' },
    ],
    nextLabel: 'Battle 2 · Dual / Two Foods',
    cosori: {
      id: 'cosori-turboblaze-6qt', brand: 'Cosori', name: 'Cosori TurboBlaze 6-Qt', short: 'TurboBlaze',
      badge: 'Winner — Single Basket', score: 9.0, price: '$89.99',
      priceLabel: 'Price · Dark Gray checked 23 Dec 2026',
      priceNote: 'Dark Gray was $89.99 and Light Gray $129.99 in the maker store on 23 Dec 2026. Same name, different price by color — check the exact color and seller.',
      href: 'https://www.amazon.com/dp/B0C33CHG99?tag=pcexplorers-20',
      image: '/images/ninja-vs-cosori-air-fryer/cosori-turboblaze-6qt.webp',
      alt: 'Cosori TurboBlaze 6-qt air fryer with square basket',
      role: 'Best for most one-basket homes',
      facts: ['6-qt square basket, wider flat floor', '90–450°F on all 9 functions', '5 fan speeds, quieter everyday cooking'],
      watch: 'Coating version can vary by SKU — check the exact listing',
      summary: 'The one-basket winner: wider flat floor, 90–450°F on every function, five fan speeds and quieter cooking, for $30 less than the Ninja at checked prices.',
      verdict: [
        'The TurboBlaze wins Battle 1 for a simple reason most guides miss: quarts measure volume, but dinner cooks on floor area. Its square basket gives you roughly 85 square inches of flat cooking floor in lab measurement, against about 75 in the Ninja AF181, even though the Ninja claims the bigger quart number. Salmon fillets lie flat. Wings sit in one layer instead of a pile. Cutlets brown edge to edge instead of steaming where they overlap. That one fact changes more weeknight dinners than any preset button.',
        'Then Cosori adds range the Ninja cannot match. You get 90–450°F on all nine functions, so the same machine proofs dough, dehydrates herbs, broils, bakes and still hits 450°F for frozen food. Five fan speeds mean gentle heat for delicate food and full blast for fries, and owners rarely complain about noise. At $89.99 in Dark Gray it undercuts the AF181 by $30. The honest watch-out is the coating story: Cosori says PFAS-free ceramic, but disclosure filings listed two SKUs under one model number, one with PTFE. Check your exact listing and box. That warning costs it points. It still wins the battle.',
      ],
      buyIf: 'you cook for 2–5 people in one basket and want salmon, wings, vegetables and baking from one quiet machine.',
      skipIf: 'you need two foods at different temperatures, strict glass cooking, or proof of coating chemistry before you buy.',
      pros: ['Wider flat floor — food cooks in one layer, not a pile', '90–450°F on every function, including proof and dehydrate', 'Five fan speeds for gentle or aggressive cooking', 'Quieter than Ninja in owner reports', '$89.99 Dark Gray at the last check — strong value'],
      cons: ['Coating version can vary by SKU — verify before buying', 'No second basket for main plus side', 'Handle adds counter depth', 'Light Gray color cost $40 more at the last check'],
      sections: [
        { h: 'Why it wins: floor area beats quarts', p: 'Put the same 2 lb of wings in both baskets and the difference is visible before you press start. In the TurboBlaze they spread across a wide square floor with air gaps between pieces. In a taller, narrower basket they stack, and stacked wings steam where they touch. Lab testing behind this guide found the Cosori ahead on fries and wings evenness, with more of each batch properly crispy and less undercooked. Ninja answers with speed and steadier temperature. For most family food — flat, spread out, one layer — evenness wins more dinners than raw speed.' },
        { h: 'Food fit and cooking times', p: 'This is a 3–5 person basket for flat food: four salmon fillets, a layer of wings, pork cutlets, a sheet of vegetables. Fresh wings take 18–24 minutes at 390–400°F. Salmon takes 7–10 minutes at 380–400°F and is done at 145°F inside. Frozen fries take 11–15 minutes. The 90°F low end is real value if you proof dough or dehydrate, and the low fan speeds stop light food blowing around. Where it struggles is volume food for a crowd: fries for five still means a second batch, and no single basket fixes that.' },
        { h: 'Counter, noise and daily living', p: 'At about 11.8 inches wide and 11.9 inches tall it slides under most cabinets, but the handle stretches depth to about 14.4 inches, so measure front to back before you order. It weighs about 13.2 lb — movable, not something you lift daily for fun. Noise is its quiet superpower: the DC motor and fan-speed control keep everyday cooking calmer than the Ninja, which matters in open-plan homes. Cleaning is one wide basket and one plate. Hand-wash both with a soft sponge; the dishwasher is allowed but shortens coating life.' },
        { h: 'Coating, cleaning and owner complaints', p: 'Owners praise performance, cleaning and value, and noise is rarely mentioned — a good sign. The complaint to know is coating confusion, not mass peeling: current listings say PFAS-free ceramic, while disclosure records show a PTFE version under the same model number. Treat the label on your exact box as the truth and ask Cosori if it matters. Like every coated basket here, expect the surface to be a consumable over two to three years of heavy use. Silicone utensils, no aerosol spray, no metal scouring pads.' },
      ],
      watts: 1725,
      howTo: ['Measure counter depth including the handle, then set the fryer with air space behind it.', 'Preheat 3–5 minutes for crisp skin; skip preheat for reheating and proofing.', 'Load one flat layer with small gaps. Crowding is the number one cause of pale food.', 'Shake or flip halfway. Use a lower fan speed for light or delicate food.', 'Check protein temperature — chicken 165°F, fish 145°F — then hand-wash basket and plate after cooling.'],
      specs: [
        { label: 'Capacity', value: '6 qt, square basket, serves 3–5' }, { label: 'Temperature', value: '90–450°F on all 9 functions' },
        { label: 'Power', value: '1,725W' }, { label: 'Size and weight', value: '11.8 × 14.4 × 11.9 in with handle, 13.2 lb' },
        { label: 'Fan', value: 'DC motor, 5 fan speeds' }, { label: 'Warranty', value: '2-year limited (confirm state coverage)' },
      ],
      reviewHref: '/best-air-fryers-usa', reviewLabel: 'See the TurboBlaze in our Best USA ranking',
    },
    ninja: {
      id: 'ninja-af181-pro-xl', brand: 'Ninja', name: 'Ninja AF181 Pro XL 6.5-Qt', short: 'AF181',
      badge: 'Runner-Up — Frozen Food Specialist', score: 8.5, price: '$119.99',
      priceLabel: 'Price · sale checked 23 Dec 2026',
      priceNote: 'Sale price checked 23 Dec 2026 against a $179.99 list. Recheck the exact model and seller; older AF141 and AF161 listings are different machines.',
      href: search('Ninja AF181 Pro XL 6.5 qt air fryer'),
      image: '/images/ninja-vs-cosori-air-fryer/ninja-af181.webp',
      alt: 'Ninja AF181 Pro XL 6.5-qt air fryer with Max Crisp',
      role: 'Best for frozen food and simple buttons',
      facts: ['6.5-qt basket, extra volume', '450°F Max Crisp for frozen fries and nuggets', 'Plain physical controls, easy to learn'],
      watch: 'Louder, taller body, 450°F is Max Crisp only',
      summary: 'The frozen-food specialist: fixed 450°F Max Crisp, simple buttons and extra volume. Louder and narrower on the floor than the Cosori, and $30 more at checked prices.',
      verdict: [
        'The AF181 is not a consolation prize. If your freezer feeds your family — fries, tots, nuggets, frozen wings — its fixed 450°F Max Crisp setting is the most aggressive frozen-food tool in this battle, and lab tests found Ninja tots faster and temperature steadier than the Cosori. The controls are plain physical buttons anyone can learn in one evening, with no app, no touchscreen menu and no fan-speed decisions. For a buyer who wants to press two buttons and eat, that simplicity is real value.',
        'It loses Battle 1 on everyday range. Max Crisp is the only road to 450°F; every other function stops at 400°F, and there is no low-temperature proofing or dehydrating like the Cosori at 90°F. The basket holds more volume but less flat floor, so family food piles sooner. It is taller, louder, and the beeps annoy owners who cook late. At $119.99 on sale it also costs $30 more than the TurboBlaze. Buy it for frozen food and simplicity with open eyes, not as the best all-round basket.',
      ],
      buyIf: 'frozen fries, tots and nuggets are daily food and you want the simplest buttons in this guide.',
      skipIf: 'you bake, proof, dehydrate, cook delicate salmon often, or need a quiet kitchen.',
      pros: ['450°F Max Crisp built for frozen food', 'Simple physical controls, nothing to learn', 'Extra basket volume for bulky food', 'Steady temperature in lab measurement', 'Replacement baskets and plates are easy to find'],
      cons: ['450°F is Max Crisp only — 400°F ceiling otherwise', 'Loud fan and beeps owners cannot silence', 'Less flat floor than the Cosori despite bigger quarts', 'Tall body needs cabinet clearance'],
      sections: [
        { h: 'Why it nearly wins: frozen food speed', p: 'Max Crisp exists for one job and does it well. Frozen fries and tots come out shatteringly crisp because the machine holds a fixed 450°F and moves hot air hard. In comparative testing the Ninja finished tots minutes faster than the Cosori and held its set temperature with a smaller swing, which also helps thick chops and salmon cook predictably. If your week is built on frozen food, this section matters more than everything else in Battle 1, and you should buy the Ninja without apology.' },
        { h: 'Food fit and cooking times', p: 'Ninja claims up to 5 lb of fries or 9 lb of wings, and the volume is genuinely useful for bulky loads. Just know volume is not the same as a flat layer: wings for a family still crisp best split or shaken often. Frozen fries take about 11–15 minutes, fresh wings 18–24 minutes at 390–400°F, salmon 7–10 minutes to 145°F inside. What you cannot do is drop to 90°F for proofing or gentle dehydrating, and baking delicate food at a 400°F ceiling with an aggressive fan needs watching.' },
        { h: 'Counter, noise and daily living', p: 'Measure twice: maker dimensions put it around 16.3 inches deep and 14.2 inches tall, and retailer listings disagree, so plan for the larger set and check cabinet height before ordering. At about 12.6 lb it is a permanent counter resident for most homes. Noise is the daily tax — owners call it loud even in five-star reviews, and beeps cannot be turned off. Cleaning is straightforward, one basket and one crisper plate, but hand-wash to protect the coating despite the dishwasher-safe label.' },
        { h: 'Coating, cleaning and owner complaints', p: 'AF181 owners report coating peeling, chipping or bubbling on the plate and basket, sometimes after only a few uses despite hand-washing, and a few units arrived already chipped. That is the complaint pattern to inspect on day one: photograph any damage and contact support inside the return window. Newer units carry a clearer no-PTFE disclosure than older production, which is better news than the Cosori SKU confusion. Either way, treat the basket as a wearable part and replace it when it flakes.' },
      ],
      watts: 1750,
      howTo: ['Check cabinet height and counter depth first — this is a tall machine.', 'Use Max Crisp 450°F only for frozen food. Use 390–400°F for fresh chicken and vegetables.', 'Shake the basket halfway, twice for a full load of fries.', 'Watch the last 3 minutes at 450°F. Frozen food goes from crisp to dark fast.', 'Check chicken at 165°F and fish at 145°F, then hand-wash basket and plate.'],
      specs: [
        { label: 'Capacity', value: '6.5 qt single basket' }, { label: 'Temperature', value: '450°F Max Crisp fixed; 400°F max otherwise' },
        { label: 'Power', value: '1,750W, 14.6A' }, { label: 'Size and weight', value: 'About 16.3 × 12.6 × 14.2 in, 12.6 lb (listings vary)' },
        { label: 'Controls', value: 'Physical buttons, 6 functions' }, { label: 'Warranty', value: '1-year limited USA' },
      ],
      reviewHref: '/best-ninja-air-fryer', reviewLabel: 'See the AF181 in our Best Ninja ranking',
    },
  },
  {
    n: 2, id: 'battle-2-dual-two-foods', category: 'Dual / Two Foods',
    question: 'Which air fryer cooks a main and a side best at the same time?',
    winnerBrand: 'Ninja',
    winnerReason: 'Buy this one if chicken in one drawer and fries in the other is your normal dinner. Separate drawers mean separate heat, separate timing and no steam crossover.',
    runnerReason: 'The Cosori TwinFry still wins its buyer if you need one huge basket some nights and two zones other nights. Do not call it two baskets — it is one basket with a divider.',
    proof: [
      { test: 'Two separate foods', cosori: '8.4/10 — divider zones share one basket and one air space', ninja: '9.6/10 — two drawers, two heaters, two fans', winner: '✓ Winner: Ninja +1.2' },
      { test: 'One huge batch', cosori: '9.4/10 — divider out, whole-chicken space', ninja: '7.8/10 — biggest item limited to one 5-qt drawer', winner: '✓ Winner: Cosori +1.6' },
      { test: 'Finish together', cosori: 'Sync and Match controls help', ninja: 'Smart Finish built for main plus side', winner: '✓ Winner: Ninja' },
      { test: 'Top temperature', cosori: '465°F, hottest in this guide', ninja: '450°F in each drawer', winner: '✓ Winner: Cosori' },
      { test: 'Counter footprint', cosori: 'About 19 in wide, 17.2 lb', ninja: 'About 16.9 × 14.6 in, 19.4 lb', winner: '✓ Winner: Ninja on width' },
    ],
    cooking: [
      { food: 'Chicken thighs one side, fries other side', temp: '390°F / 400°F', time: '22–28 min together', note: 'The exact dinner Battle 2 exists for. Smart Finish or Sync holds the faster side.' },
      { food: 'Salmon plus broccoli', temp: '380°F / 390°F', time: '8–12 min', note: 'Salmon done at 145°F. Vegetables need light oil and a shake.' },
      { food: 'Fresh wings, both sides full', temp: '390–400°F', time: '20–26 min', note: 'Add 2–4 minutes versus a single basket. Power is shared.' },
      { food: 'Whole chicken, divider out (TwinFry only)', temp: '360–380°F', time: '50–65 min by size', note: 'Only the Cosori can do this in Battle 2. Chicken is done at 165°F in the thickest part.' },
      { food: 'Frozen fries, both sides full', temp: '400°F', time: '13–18 min', note: 'Shake both baskets halfway. Do not overfill either side.' },
    ],
    nextLabel: 'Battle 3 · Glass / No Coating',
    cosori: {
      id: 'cosori-twinfry-9qt', brand: 'Cosori', name: 'Cosori TwinFry 9-Qt', short: 'TwinFry',
      badge: 'Runner-Up — One Huge Basket', score: 8.7, price: '$179.99',
      priceLabel: 'Price · checked 23 Dec 2026',
      priceNote: 'Maker-store price checked 23 Dec 2026; seen lower elsewhere in December. Recheck exact model CAF-TF901-KUS, color and seller.',
      href: search('Cosori TwinFry 9 qt CAF-TF901-KUS'),
      image: '/images/ninja-vs-cosori-air-fryer/cosori-twinfry-9qt.webp',
      alt: 'Cosori TwinFry 9-qt air fryer with removable divider',
      role: 'Best if you sometimes need one huge basket',
      facts: ['One 9-qt basket with removable divider', 'Use as 2 × 4.5-qt zones or one big basket', '95–465°F, hottest in this battle'],
      watch: 'Divider is not two separate drawers; about 19 inches wide',
      summary: 'One huge basket that splits in two. Whole-chicken space and 465°F heat, but the divider shares one air space, so two-food cooking is never truly separate.',
      verdict: [
        'The TwinFry is the most flexible shape in this guide and the most misunderstood. It is not two baskets. It is one 9-qt basket with a removable divider, giving you two 4.5-qt zones on weeknights and one enormous cooking space when the divider comes out. That huge mode is something the Ninja DZ901 simply cannot copy: a whole chicken, a full sheet of vegetables, or wings for a crowd in a single layer. Add the hottest temperature here, 465°F, and a ceramic coating claim, and the appeal is obvious.',
        'It loses Battle 2 because the question is two foods at the same time. With the divider in, both zones share one basket and one air space, so steam and flavors cross over and each side is smaller than a Ninja drawer. Comparative testing put the Ninja ahead on fries, fried food and even browning, with the Cosori ahead only on total tray area. At about 19 inches wide it also eats counter. Buy the TwinFry for flexibility and big batches. Do not buy it expecting two independent fryers.',
      ],
      buyIf: 'whole chicken or one huge batch matters as much as two-zone weeknight cooking.',
      skipIf: 'main plus side at different temperatures is your normal dinner, or your counter cannot take the width.',
      pros: ['Divider out equals one huge 9-qt basket', '465°F top temperature, hottest here', 'Ceramic coating claim from Cosori', 'Sync and Match controls for two zones', 'Lighter than the Ninja dual at 17.2 lb'],
      cons: ['Divider zones are not separate drawers', 'Steam and flavors cross between zones', 'About 19 inches wide on the counter', 'Each zone is 4.5 qt, smaller than Ninja drawers'],
      sections: [
        { h: 'Divider versus drawers, in plain words', p: 'Imagine two rooms with a curtain instead of a wall. That is the TwinFry with its divider in. Each zone can run its own temperature and timer, which is genuinely useful, but hot air and steam move around the divider, so fries pick up chicken moisture and delicate food shares smells. The Ninja drawers are two rooms with walls and separate heaters. Neither design is a trick — they solve different dinners. The mistake is paying for one while expecting the other, and competitor guides that call the TwinFry two baskets set buyers up for exactly that disappointment.' },
        { h: 'Food fit and cooking times', p: 'Divider out, this is a family machine: whole chicken in about 50–65 minutes depending on size, finished at 165°F inside, or a single layer of wings and vegetables no 6-qt basket can hold. Divider in, plan salmon and broccoli in 8–12 minutes, or chicken and fries together in roughly 22–28 minutes with Sync holding the faster side. The 465°F ceiling crisps frozen food hard, but watch the last minutes closely. Both zones full means each side cooks a few minutes slower than the same food alone.' },
        { h: 'Counter, noise and daily living', p: 'Width is the price of flexibility: about 19 inches across, 11.1 inches deep and 11.9 inches tall, at 17.2 lb. It fits under cabinets more easily than tall single baskets, but it claims a wide stretch of counter forever. One big basket means one big wash, which many owners prefer to two drawers and two plates. The divider itself needs washing and storage. Noise sits between the quiet TurboBlaze and the loud Ninja dual — present, not punishing.' },
        { h: 'Coating, cleaning and owner complaints', p: 'Cosori describes the TwinFry basket as PFAS-free ceramic. Apply the same rule as Battle 1: read the exact listing and box, because Cosori coating versions have varied by SKU on other models. The wide basket corners collect grease, so soak before scrubbing and never use metal pads. Owners love the big-batch mode and the flexibility; the recurring disappointment comes from buyers who expected sealed separate drawers. This guide is telling you plainly so that is not you.' },
      ],
      watts: 1750,
      howTo: ['Decide the mode before loading: divider in for two zones, divider out for one huge batch.', 'Set each zone temperature and time, then use Sync so both sides finish together.', 'Keep food in one layer per zone. The divider does not create extra floor space.', 'Shake each zone halfway. Expect a few extra minutes when both sides are full.', 'Check chicken at 165°F and fish at 145°F, then soak and hand-wash basket and divider.'],
      specs: [
        { label: 'Capacity', value: '9 qt as one basket or 2 × 4.5 qt zones' }, { label: 'Temperature', value: '95–465°F' },
        { label: 'Power', value: '1,750W total' }, { label: 'Size and weight', value: 'About 19.0 × 11.1 × 11.9 in, 17.2 lb' },
        { label: 'Controls', value: 'Sync Cook and Match Cook' }, { label: 'Warranty', value: '2-year limited (confirm state coverage)' },
      ],
      reviewHref: '/best-dual-basket-air-fryer', reviewLabel: 'See the TwinFry in our Dual Basket ranking',
    },
    ninja: {
      id: 'ninja-dualzone-dz901', brand: 'Ninja', name: 'Ninja DualZone DZ901 10-Qt', short: 'DZ901',
      badge: 'Winner — Dual / Two Foods', score: 9.1, price: '$199.99',
      priceLabel: 'Price · checked 23 Dec 2026',
      priceNote: 'Maker-store price checked 23 Dec 2026. The thermometer DZ950 moved between $129.99 and $219.99 in December — if a verified DZ950 deal is live, it replaces this buy button. Check exact model and color.',
      href: search('Ninja DualZone DZ901 10 qt air fryer'),
      image: '/images/ninja-vs-cosori-air-fryer/ninja-dualzone-dz901.webp',
      alt: 'Ninja DualZone DZ901 10-qt air fryer with two separate drawers',
      role: 'Best for two truly separate foods',
      facts: ['Two separate 5-qt drawers', 'Own heater and fan in each drawer', 'Smart Finish helps both foods end together'],
      watch: 'Big and heavy; no whole-chicken single basket',
      summary: 'Two real fryers in one body. Separate drawers, separate heat and Smart Finish make main plus side the easiest dinner in this guide.',
      verdict: [
        'The DZ901 wins Battle 2 because it is the only candidate that truly cooks two dinners at once. Each 5-qt drawer has its own heater and fan, so chicken can roast at one temperature while fries crisp at another, with no steam crossing over and no flavor mixing. Smart Finish holds the faster side so both foods land on the table together, and Match Cook copies one setting to both drawers for double batches. Comparative testing put Ninja dual ahead of the TwinFry on fries, fried food and even browning. This is the family weeknight machine.',
        'The costs are size, weight and flexibility. At about 19.4 lb it lives where you put it, and two baskets plus two plates means double washing-up. The biggest single item is limited to one 5-qt drawer, so there is no whole-chicken mode and no huge single layer. At $199.99 it is also the most expensive dual here, though a verified DZ950 deal near $129.99 would change that math overnight. Buy the DZ901 if main plus side is your normal dinner. That is the job, and nothing else in this guide does it as well.',
      ],
      buyIf: 'main plus side finishing together is your normal family dinner, most nights of the week.',
      skipIf: 'you need one huge basket for whole chicken, a small counter, or quiet cooking.',
      pros: ['Two truly separate drawers with own heaters', 'Smart Finish ends both foods together', 'Each drawer is a full 5 qt', 'No steam or flavor crossover', 'Strongest fried-food results in comparative testing'],
      cons: ['Big and heavy at about 19.4 lb', 'Double washing-up: two baskets, two plates', 'No single huge basket mode', 'Two fans are loud'],
      sections: [
        { h: 'Why separate drawers win this battle', p: 'Separation is not a spec-sheet word; it is dinner working. Fries stay dry while chicken renders. Salmon cooks gently while broccoli chars. One side can finish early and hold while the other catches up, instead of both foods compromising in shared air. Each drawer is 5 qt, bigger than the TwinFry zones, so a family side dish fits without crowding. That is why the margin here is clear even though the TwinFry is the more flexible shape overall. Battle 2 asks one question, and the DZ901 is the direct answer.' },
        { h: 'Food fit and cooking times', p: 'Chicken thighs and fries together take roughly 22–28 minutes with Smart Finish managing the gap. Salmon and broccoli land in 8–12 minutes. Wings in both drawers take 20–26 minutes, a few minutes slower than a single basket because power is shared — the rated watts are the total for the machine, not per drawer, so running both sides does not double your electricity bill. What it cannot do is swallow a whole chicken or one giant layer. Families who need that weekly should read the TwinFry section again.' },
        { h: 'Counter, noise and daily living', p: 'Plan a permanent home: roughly 16.9 inches wide, 14.6 inches deep, 12.6 inches tall and 19.4 lb. It fits under standard cabinets but dominates the counter it claims. Two fans make it one of the loudest machines in this guide, and beeps add to the soundtrack. Cleaning is the other daily tax — two baskets, two crisper plates, grease in both. Owners accept these costs because the dinner it produces is so easy. Go in knowing the trade and you will be happy; discover it later and you will not.' },
        { h: 'Coating, cleaning and owner complaints', p: 'DualZone owners report the same coating story as every coated basket: chipping and peeling over time, rust around rivets on some units, and handle finish wearing. Hand-wash both baskets with a soft sponge, inspect on day one, and replace plates when they flake. Ninja does not make a PFAS-free claim for these drawers on the page checked, so strict coating avoiders belong in Battle 3 with the glass Crispi Pro. Replacement baskets are sold, which softens the long-term cost.' },
      ],
      watts: 1690,
      howTo: ['Load protein in one drawer and the side in the other, one layer each.', 'Set each drawer temperature and time for its own food.', 'Press Smart Finish so both drawers end together, or Match Cook for double batches.', 'Shake each basket halfway. Add a few minutes when both drawers are full.', 'Check chicken at 165°F and fish at 145°F, then hand-wash both baskets and plates.'],
      specs: [
        { label: 'Capacity', value: '10 qt total, 2 × 5 qt separate drawers' }, { label: 'Temperature', value: 'Up to 450°F per drawer' },
        { label: 'Power', value: 'About 1,690W total for both drawers' }, { label: 'Size and weight', value: 'About 16.9 × 14.6 × 12.6 in, 19.4 lb' },
        { label: 'Controls', value: 'Smart Finish and Match Cook' }, { label: 'Warranty', value: '1-year limited USA' },
      ],
      reviewHref: '/reviews/ninja-dualzone-dz901', reviewLabel: 'Read our full Ninja DualZone DZ901 review',
    },
  },
  {
    n: 3, id: 'battle-3-glass-no-coating', category: 'Glass / No Coating',
    question: 'Which brand is better if you want to avoid a coated basket?',
    winnerBrand: 'Ninja',
    winnerReason: 'Buy this one if true glass is the reason you are shopping. Cosori cannot win a glass battle without a glass candidate.',
    runnerReason: 'The Cosori Iconic still wins its buyer if you want a normal basket, stainless body and ceramic surface without hot glass handling. Just never call it glass.',
    proof: [
      { test: 'True glass vessel', cosori: 'No — ceramic alternative, not glass', ninja: 'Yes — borosilicate glass containers', winner: '✓ Winner: Ninja only' },
      { test: 'Everyday handling', cosori: 'Easier — normal basket you can shake', ninja: 'Hot, heavy glass needs mitts and care', winner: '✓ Winner: Cosori' },
      { test: 'Cook, serve and store', cosori: 'Transfer food to another dish', ninja: 'Same glass dish cooks, serves and stores', winner: '✓ Winner: Ninja' },
      { test: 'Temperature control', cosori: '90–450°F, five fan speeds, smart features', ninja: '80–450°F dial on the Pro', winner: 'Tie — both strong' },
      { test: 'Price at checked prices', cosori: '$249 checked 23 Dec 2026', ninja: '$249.99–$299.95 by color', winner: '✓ Winner: Cosori on price' },
    ],
    cooking: [
      { food: 'Chicken breast, 6–8 oz each', temp: '390–400°F', time: '15–20 min', note: 'Glass surface is about 8 × 8 inches. More breasts need more time or a second batch. Done at 165°F.' },
      { food: 'Chicken wings, about 2 lb', temp: '400°F', time: '30–35 min in glass', note: 'Toss during cooking. A wide coated basket is faster for wings; glass is the coating choice, not the speed choice.' },
      { food: 'Salmon fillet', temp: '380–400°F', time: '10–15 min', note: 'Done at 145°F. Glass lets you watch the skin without opening.' },
      { food: 'Frozen fries, half pound', temp: '400°F', time: '10–15 min', note: 'Two pounds can take 30–35 minutes in glass. Batch size decides happiness here.' },
      { food: 'Whole chicken, 3–4 lb', temp: '360–380°F', time: 'About 60 min', note: 'Crispi Pro height fits the bird; check 165°F in the thickest part.' },
    ],
    nextLabel: 'Battle 4 · Budget / Small Kitchen',
    cosori: {
      id: 'cosori-iconic-6-5qt', brand: 'Cosori', name: 'Cosori Iconic 6.5-Qt', short: 'Iconic',
      badge: 'Runner-Up — Ceramic Alternative', score: 8.4, price: '$249',
      priceLabel: 'Price · checked 23 Dec 2026',
      priceNote: 'Maker-store price checked 23 Dec 2026. Verify the 5-year warranty claim on the official product page before relying on it; generic Cosori wording says 2 years.',
      href: search('Cosori Iconic stainless steel 6.5 qt air fryer'),
      image: '/images/ninja-vs-cosori-air-fryer/cosori-iconic.webp',
      alt: 'Cosori Iconic 6.5-qt stainless steel air fryer with ceramic basket',
      role: 'Closest Cosori alternative — ceramic, not glass',
      facts: ['Stainless-steel body, ceramic basket and plate claim', '90–450°F, 5 fan speeds, smart features', 'Normal basket handling, no hot glass dish'],
      watch: 'Still a coated cooking surface',
      summary: 'A premium stainless basket fryer with a ceramic surface. Easier to live with than hot glass, but it is not a glass air fryer and never will be.',
      verdict: [
        'The Iconic is Cosori answering the coating question with materials instead of glass: a stainless-steel body, a ceramic-coated basket and plate Cosori says is made without PFAS, the same 90–450°F range and five fan speeds as the TurboBlaze, plus smart features. As a machine to live with, it is easier than the Crispi Pro in every daily way. You shake a normal basket. Nothing hot and heavy needs two hands and mitts. Food spreads across a wide floor instead of an 8-by-8-inch glass surface.',
        'It loses Battle 3 on the question itself. Ceramic is a coating. It can scratch, fade and flake like every coating in this guide, and a buyer whose whole point is no coated surface touching food gets nothing here that the $89.99 TurboBlaze does not already claim. At $249 you are paying for steel, looks and features, not for glass. Buy the Iconic if you want the premium Cosori basket experience. If the word glass brought you to this battle, buy the Ninja.',
      ],
      buyIf: 'you want a premium stainless basket, ceramic surface and normal handling, and glass itself does not matter.',
      skipIf: 'you want zero coating, cook-store-serve glass dishes, or the same cooking for $160 less in the TurboBlaze.',
      pros: ['Stainless-steel body looks and feels premium', 'Normal basket handling — shake it like any fryer', '90–450°F with five fan speeds', 'Smart features and app control', 'No hot, heavy glass to manage'],
      cons: ['Ceramic is still a coating, not glass', '$249 for cooking the TurboBlaze mostly matches', 'Coating will wear like every coating here', 'Verify the long warranty claim before trusting it'],
      sections: [
        { h: 'Ceramic versus glass, honestly', p: 'Ceramic nonstick is a sol-gel silica coating that makers claim is made without PFAS or PTFE. That removes the fluoropolymer question, which is a real step. But the exact formula is usually undisclosed, release fades with heat and abrasion, and plates scratch over months of heavy use. Glass removes the coating question from the vessel entirely. Those are different promises at different prices, and honest guides keep them separate. The Iconic is a good ceramic fryer. It is not a glass fryer at any price.' },
        { h: 'Food fit and cooking times', p: 'Cooking is TurboBlaze-class: fresh wings 18–24 minutes at 390–400°F, salmon 7–10 minutes to 145°F, frozen fries 11–15 minutes, with a wide floor that fits family food in one layer. The low 90°F end proofs and dehydrates, and low fan speeds treat delicate food gently. Against the Crispi Pro it is faster for wings and fries because the basket is wider. Against its own cheaper brother, the TurboBlaze, the food results are close enough that the $160 gap buys materials and features, not better dinners.' },
        { h: 'Counter, noise and daily living', p: 'Stainless steel is the point and the chore: it looks premium and shows fingerprints. The body is a normal basket-fryer shape that fits standard counters, and the DC motor keeps noise in the calmer Cosori class. Cleaning is one basket and one plate, hand-washed to protect the ceramic. No glass to chip, no lids to store, no mitts routine. For many buyers that daily ease beats the purity of glass, and there is no shame in choosing it — as long as nobody sold it to you as glass.' },
        { h: 'Coating, cleaning and owner complaints', p: 'This is a newer premium model, so long-term owner history is thinner than the TurboBlaze or DZ901. Expect the standard ceramic story: hand-wash, soft sponge, silicone utensils, and a surface that slowly loses release over heavy use. Confirm two things before buying: the exact coating wording on the listing, and the warranty term on the official page, because a 5-year claim circulates in secondary sources while generic Cosori wording says 2 years. Premium price deserves premium paperwork.' },
      ],
      watts: 1750,
      howTo: ['Set the steel body with air space behind it and keep the cord off hot surfaces.', 'Preheat 3–5 minutes for crisp skin; use low fan speeds for delicate food.', 'Load one flat layer. The wide floor is the advantage — do not waste it by piling.', 'Shake halfway and check protein temperatures: chicken 165°F, fish 145°F.', 'Hand-wash basket and plate with a soft sponge to protect the ceramic surface.'],
      specs: [
        { label: 'Capacity', value: '6.5 qt single basket' }, { label: 'Temperature', value: '90–450°F, 5 fan speeds' },
        { label: 'Power', value: 'About 1,750W class' }, { label: 'Body', value: 'Stainless steel, ceramic basket and plate claim' },
        { label: 'Controls', value: 'Smart features with app control' }, { label: 'Warranty', value: 'Verify term on official page before buying' },
      ],
      reviewHref: '/best-glass-air-fryer', reviewLabel: 'Read our Best Glass Air Fryer ranking',
    },
    ninja: {
      id: 'ninja-crispi-pro-as101', brand: 'Ninja', name: 'Ninja Crispi Pro AS101', short: 'Crispi Pro',
      badge: 'Winner — Glass / No Coating', score: 9.2, price: '$249.99–$299.95',
      priceLabel: 'Price · by color, checked 23 Dec 2026',
      priceNote: 'Color changes model code and price: some colors were $249.99 and others $299.95 in December checks. Recheck exact color, seller and price.',
      href: 'https://www.amazon.com/dp/B0FPPP568C?tag=pcexplorers-20',
      image: '/images/ninja-vs-cosori-air-fryer/ninja-crispi-pro-as101.webp',
      alt: 'Ninja Crispi Pro AS101 glass air fryer with borosilicate container',
      role: 'Best true glass / no basket coating',
      facts: ['Glass cooking vessel, no coating on the glass', 'Cook, serve and store in the same dish', 'Clearest answer for strict coating avoiders'],
      watch: 'Hot, heavy glass; price changes by color',
      summary: 'The only true glass candidate in this guide, with a real temperature dial. Hot and heavy to handle, and still the clear winner for coating avoiders.',
      verdict: [
        'The Crispi Pro wins Battle 3 before cooking starts, because it is the only candidate actually made of glass. Food cooks in borosilicate containers with no coating on the vessel, then the same dish serves at the table and stores in the fridge with a lid. The Pro fixes the original Crispi weakness with a real 80–450°F temperature dial and a fixed heating element, so glass buyers no longer give up control. If avoiding a coated basket is why you are shopping, this is the answer and Cosori has no reply.',
        'Now the honest costs. Food still sits on crisper plates with a ceramic coating Ninja describes as PFAS-free, so zero coating of any kind is not quite true. The cooking surface is about 8 by 8 inches, so wings and fries for a family take longer or need batches. Hot glass is heavy, needs mitts, and rare shattering reports exist — inspect for chips and never use a damaged container. Price swings from $249.99 to $299.95 by color. None of that changes the battle result. It just tells you exactly what winning costs.',
      ],
      buyIf: 'true glass cooking, serving and storing in one dish matters more than speed, width or price.',
      skipIf: 'you cook wings and fries for a family nightly, hate handling hot glass, or need a budget under $200.',
      pros: ['True glass vessel with no coating on the glass', 'Cook, serve and store in the same dish', 'Real 80–450°F temperature dial', 'Watch food cook through the glass', 'Two container sizes for meals and leftovers'],
      cons: ['Crisper plates are still ceramic-coated', 'Hot, heavy glass needs mitts and care', 'Narrow 8 × 8 inch cooking surface', 'Price changes by color, up to $299.95'],
      sections: [
        { h: 'Why glass wins this battle outright', p: 'Battle 3 asks which brand avoids a coated basket. Ninja answers with glass. Cosori answers with ceramic and hopes you do not notice the difference. Glass does not flake into food, does not lose release over time, and lets you see browning without opening the machine and dumping heat. The cook-serve-store system is genuinely useful for meal prep and leftovers. That is a category win, not a points win, which is why the margin here is the biggest in the guide despite the Crispi Pro flaws listed honestly below.' },
        { h: 'Food fit and cooking times', p: 'Height is generous, width is not. A 3–4 lb whole chicken fits and takes about 60 minutes. One or two chicken breasts take 15–20 minutes; five or six take 20–25. Salmon takes 10–15 minutes to 145°F. But 2 lb of wings can take 30–35 minutes and 2 lb of fries the same, because everything crowds onto an 8-by-8-inch surface. For one to three people this is a pleasure. For a hungry family of five, a wide coated basket from Battle 1 or 2 will make dinner faster and tempers shorter.' },
        { h: 'Counter, noise and daily living', p: 'Glass changes your routine. Containers are heavy when full, hot on every side, and need mitts and a heat-safe landing spot. Lids need storage. The base is a permanent counter resident at this price. In return, leftovers go straight to the fridge in the cooking dish, reheating happens in the same glass, and there is no basket coating to baby. Noise is present, around the louder end for a single unit. Inspect rims for chips, let hot glass cool before cold water, and follow the manual over the advertising.' },
        { h: 'Glass safety, cleaning and owner complaints', p: 'Owners love the visibility and the storage system. Complaints center on hot handling, awkward lids, weight, and rare glass shattering, including reports during normal use and cleaning. Borosilicate resists temperature shock well, but a chipped rim is a weak point heat can finish. Never cook in a chipped container, budget for a replacement dish, and clean the ceramic crisper plates gently by hand. The glass itself is the easiest surface in this guide to keep truly clean, which is part of why buyers pay the premium.' },
      ],
      watts: 1800,
      howTo: ['Inspect the glass for chips before every cook. Never use a damaged container.', 'Set temperature with the dial; preheat briefly for crisp skin.', 'Load food in one layer on the crisper plate. The surface is narrow, so do not pile.', 'Use mitts for every move. Land hot glass on a heat-safe surface, never a cold wet counter.', 'Check chicken at 165°F and fish at 145°F. Let glass cool before washing or the fridge.'],
      specs: [
        { label: 'Capacity', value: '6-qt plus 2.5-qt glass containers' }, { label: 'Temperature', value: '80–450°F dial, 6 functions' },
        { label: 'Power', value: '1,800W' }, { label: 'Cooking surface', value: 'About 8 × 8 inches' },
        { label: 'Vessel', value: 'Borosilicate glass, ceramic-coated crisper plates' }, { label: 'Warranty', value: '1-year limited USA' },
      ],
      reviewHref: '/best-glass-air-fryer', reviewLabel: 'See the Crispi Pro in our Best Glass ranking',
    },
  },
  {
    n: 4, id: 'battle-4-budget-small', category: 'Budget / Small Kitchen',
    question: 'Which brand gives more air fryer for less money in a small kitchen?',
    winnerBrand: 'Cosori',
    winnerReason: 'Buy this one for a small kitchen or a tight budget. More room, 450°F heat and the lowest watts in this guide. Honest warning: if the TurboBlaze fits your counter at the same $89.99, it is better value still.',
    runnerReason: 'The Ninja AF101 still wins its buyer if you want the simplest compact machine and find it from a trusted seller. It is a legacy model now, so check seller and warranty before paying.',
    proof: [
      { test: 'Room for food', cosori: '5-qt square basket, fits a 4-lb chicken per maker', ninja: '4-qt round basket, couples and sides', winner: '✓ Winner: Cosori' },
      { test: 'Top temperature', cosori: '450°F', ninja: '400°F ceiling', winner: '✓ Winner: Cosori' },
      { test: 'Electricity per 20-min cook', cosori: '1,500W, about 9.3¢ at full power', ninja: '1,550W, about 9.6¢ at full power', winner: '✓ Winner: Cosori by 0.3¢' },
      { test: 'Simplicity', cosori: 'Touch presets to learn', ninja: 'Plain buttons, nothing to learn', winner: '✓ Winner: Ninja' },
      { test: 'Buying safely in 2027', cosori: 'Current model in maker store', ninja: 'Legacy model, retailer-only, check seller', winner: '✓ Winner: Cosori' },
    ],
    cooking: [
      { food: 'Chicken wings, about 1.5 lb', temp: '390–400°F', time: '20–26 min', note: 'Smaller baskets crowd fast. Split 2 lb into two batches for crisp skin.' },
      { food: 'Frozen fries', temp: '400°F', time: '12–16 min', note: 'Shake twice. The Cosori 450°F option crisps faster; watch closely.' },
      { food: 'Salmon fillet', temp: '380–400°F', time: '8–11 min', note: 'Done at 145°F inside. Perfect small-kitchen dinner in either brand.' },
      { food: 'Vegetables', temp: '375–400°F', time: '6–10 min', note: 'Light oil, shake halfway. One layer only.' },
      { food: 'Frozen nuggets', temp: '390–400°F', time: '8–12 min', note: 'Flip halfway. Package directions win over charts.' },
    ],
    cosori: {
      id: 'cosori-pro-le-5qt', brand: 'Cosori', name: 'Cosori Pro LE 5-Qt', short: 'Pro LE',
      badge: 'Winner — Budget / Small', score: 8.6, price: '$89.99',
      priceLabel: 'Price · checked 23 Dec 2026',
      priceNote: 'Maker-store price checked 23 Dec 2026. At the same $89.99, the larger TurboBlaze in Battle 1 is better value if it fits your counter.',
      href: search('Cosori Pro LE 5 qt CAF-L501-KUS air fryer'),
      image: '/images/ninja-vs-cosori-air-fryer/cosori-pro-le.webp',
      alt: 'Cosori Pro LE 5-qt compact air fryer',
      role: 'Best budget and small-kitchen pick',
      facts: ['5-qt square basket in a compact body', '450°F top temperature', 'Lowest watts in this guide at 1,500W'],
      watch: 'Coating peeling is its most reported complaint',
      summary: 'More room and more heat than the Ninja budget pick, in a compact body that sips power. Only buy it over the TurboBlaze if size is the reason.',
      verdict: [
        'The Pro LE wins Battle 4 by giving a small kitchen a real basket. Five quarts in a square shape holds a 4-lb chicken by the maker claim and a proper layer of wings or fries for two to three people, where the 4-qt Ninja is already crowding. It reaches 450°F for frozen food, runs on the lowest watts in this guide, and stays a current model you can buy from the maker with a clear warranty path. For a first air fryer, a dorm, or a tight counter, that is the right package.',
        'Two honest warnings before you buy. First, coating peeling after light use is this model most reported owner complaint, so hand-wash from day one and inspect early. Second, the value math is awkward: at $89.99 it costs the same as the bigger, quieter, wider TurboBlaze in Battle 1. If the TurboBlaze fits your counter, buy that instead and skip this battle entirely. The Pro LE is for buyers whose kitchen, not whose wallet, sets the limit.',
      ],
      buyIf: 'your counter is small, you cook for 1–3 people, and you still want 450°F heat and a square basket.',
      skipIf: 'the TurboBlaze fits your kitchen at the same price, or you cook for four or more every night.',
      pros: ['5-qt square basket in a compact body', '450°F for frozen food', 'Lowest electricity use in this guide', 'Current model with maker-store support', 'Fits a 4-lb chicken per maker'],
      cons: ['Coating peeling is the top owner complaint', 'Same price as the bigger TurboBlaze', 'Touch presets take a little learning', 'Too small for family batches'],
      sections: [
        { h: 'Why it wins the budget battle', p: 'Budget buyers get punished twice: once by small baskets that force second batches, and once by weak heat that leaves frozen food pale. The Pro LE avoids both. Its square floor spreads food better than a round 4-qt basket, and 450°F crisps fries and nuggets properly instead of steaming them at a 400°F ceiling. Add the lowest running cost here and a current-model warranty path, and the margin over the legacy Ninja is clear even before price enters the argument.' },
        { h: 'Food fit and cooking times', p: 'Cook for one to three people and it feels generous: about 1.5 lb of wings in 20–26 minutes, frozen fries in 12–16, salmon in 8–11 minutes to 145°F, vegetables in 6–10. Cook for four and you will feel every missing quart, because crowding is the failure mode of every compact fryer. Split big loads into two batches rather than piling food and hoping. The honest family answer is Battle 1 or Battle 2, not a small basket working overtime.' },
        { h: 'Counter, noise and daily living', p: 'The compact body is the reason to buy it: roughly 10.8 inches wide, easy to store, light enough to move between counter and cupboard at about 10 lb. That makes it right for small kitchens, dorms and second homes where a 19-inch dual basket would never fit. Noise is moderate Cosori class, calmer than Ninja equivalents. Cleaning is one basket and one plate. Hand-wash both, because this model coating record means the dishwasher shortcut is a false economy.' },
        { h: 'Coating, cleaning and owner complaints', p: 'Say it plainly: peeling nonstick after light use is the most common Pro LE complaint in owner reporting, sometimes after a few sessions and gentle cleaning. That does not make every unit bad, but it makes your first weeks important. Inspect the basket on arrival, photograph any flaw, hand-wash with a soft sponge, use silicone utensils, and claim early if the surface lifts. A budget fryer that needs a replacement basket in month three is not a bargain, so protect the coating like it matters — because on this model it does.' },
      ],
      watts: 1500,
      howTo: ['Give the compact body air space behind it; small does not mean sealed in a corner.', 'Preheat briefly for frozen food; use 450°F only when crisping, and watch closely.', 'Load one layer. Split wings and fries instead of piling them.', 'Shake halfway, twice for fries. Check chicken at 165°F and fish at 145°F.', 'Hand-wash basket and plate every time to protect the coating.'],
      specs: [
        { label: 'Capacity', value: '5 qt square basket' }, { label: 'Temperature', value: '170–450°F' },
        { label: 'Power', value: '1,500W, lowest in this guide' }, { label: 'Size and weight', value: 'About 10.7 × 10.8 × 11.9 in, 10 lb' },
        { label: 'Controls', value: 'Touch presets' }, { label: 'Warranty', value: '2-year limited (confirm state coverage)' },
      ],
      reviewHref: '/best-budget-air-fryer', reviewLabel: 'See more picks in our Best Budget ranking',
    },
    ninja: {
      id: 'ninja-af101-4qt', brand: 'Ninja', name: 'Ninja AF101 4-Qt', short: 'AF101',
      badge: 'Runner-Up — Simplest Compact', score: 8.1, price: 'Check price',
      priceLabel: 'Legacy model · retailer-only',
      priceNote: 'The AF101 is delisted from the Ninja maker store. No fake price printed here — check the exact seller, condition and warranty before buying.',
      href: search('Ninja AF101 4 qt air fryer'),
      image: '/images/ninja-vs-cosori-air-fryer/ninja-af101.webp',
      alt: 'Ninja AF101 4-qt compact air fryer',
      role: 'Best simple compact for one or two people',
      facts: ['Compact 4-qt basket for couples and sides', 'Plain buttons, nothing to learn', 'Ceramic-coated basket'],
      watch: 'Legacy model — check seller and warranty',
      summary: 'A simple, proven compact fryer with plain buttons. Smaller, cooler and harder to buy safely than the Cosori in 2027.',
      verdict: [
        'The AF101 earned its reputation honestly. It is a compact 4-qt fryer with plain buttons, a ceramic-coated basket and cooking results that expert testers ranked at the top of its class for crisp potatoes, wings and salmon. For one or two people cooking sides and small mains, it is easy to learn, easy to store and hard to misuse. If you find one new from a trusted seller at a fair price, it will cook well for years of small dinners.',
        'It loses Battle 4 on 2027 buying reality. The basket is smaller and rounder, so food crowds sooner. The temperature ceiling is 400°F, so frozen food crisps slower than the 450°F Cosori. Most importantly, Ninja no longer sells it in its own store, which means retailer-only stock, uncertain warranty handling and prices this guide refuses to invent. A beginner buying a first fryer deserves a current model with clear support. That is the Pro LE, or the TurboBlaze if it fits.',
      ],
      buyIf: 'you cook for one or two, want the simplest buttons, and find it new from a seller you trust.',
      skipIf: 'you cook for three or more, want 450°F frozen crisping, or want maker-store warranty clarity.',
      pros: ['Plain buttons, nothing to learn', 'Compact and easy to store', 'Proven crisping in expert testing', 'Ceramic-coated basket', 'Right size for couples and sides'],
      cons: ['Legacy model, retailer-only in 2027', '400°F ceiling slows frozen food', '4-qt round basket crowds quickly', 'Warranty path depends on the seller'],
      sections: [
        { h: 'Why people still love this little Ninja', p: 'Simplicity ages well. Four functions, plain controls, no app, no menu tree, and a basket that wipes clean. Expert testing praised its golden potatoes, crisp tots, juicy wings and moist salmon, with cooking quality matching much newer machines. For a couple reheating, roasting vegetables or crisping a small batch of wings, it does the job without taking over the kitchen. The problem is never the cooking. The problem is buying one safely in 2027 and feeding more than two people from it.' },
        { h: 'Food fit and cooking times', p: 'Think sides and small mains: fries for two in 12–16 minutes at 400°F, salmon in 8–11 minutes to 145°F, vegetables in 6–10, nuggets in 8–12. Wings are the limit — 2 lb needs two batches for crisp skin, which erases the speed advantage. The 400°F ceiling means frozen food needs the top of every time range. None of this is a flaw for the right household. It is a flaw for a family that bought quarts without reading this section.' },
        { h: 'Counter, noise and daily living', p: 'At about 11 inches wide and 10.6 lb it stores in a cupboard and comes out when needed, which big dual baskets never do. That makes it right for small kitchens, dorms and occasional cooking. Noise is Ninja-class: a strong fan you will hear, with beeps to match. Cleaning is one small basket and plate, hand-washed to protect the ceramic coating. Daily living is easy precisely because the machine asks so little of you.' },
        { h: 'Buying a legacy model safely', p: 'Delisted does not mean dangerous. It means you must check what a maker-store page would have told you: exact model code, new or refurbished condition, seller reputation, return window and who honors the warranty. Replacement baskets exist for many Ninja models, which helps long-term ownership. Do not pay a premium collector price for old stock, and do not confuse AF101 with AF141 or AF161 listings — different sizes, different temperatures. If any of that checking feels like work, buy the current Cosori and start cooking.' },
      ],
      watts: 1550,
      howTo: ['Check the exact model code and seller before buying legacy stock.', 'Preheat briefly, then load one layer only — the basket is small.', 'Use 400°F for frozen food and shake twice for fries.', 'Split wings into two batches for crisp skin.', 'Check chicken at 165°F and fish at 145°F, then hand-wash basket and plate.'],
      specs: [
        { label: 'Capacity', value: '4 qt round basket' }, { label: 'Temperature', value: '105–400°F' },
        { label: 'Power', value: '1,550W' }, { label: 'Size and weight', value: 'About 13.6 × 11 × 13.3 in, 10.6 lb' },
        { label: 'Controls', value: 'Plain buttons, 4 functions' }, { label: 'Warranty', value: 'Depends on seller — verify before buying' },
      ],
      reviewHref: '/best-budget-air-fryer', reviewLabel: 'See more picks in our Best Budget ranking',
    },
  },
];

const scorecard = [
  { category: 'Cooking evenness', weight: 20, cosori: 9.2, ninja: 8.7 },
  { category: 'Two separate foods', weight: 15, cosori: 8.4, ninja: 9.6 },
  { category: 'Value for money', weight: 15, cosori: 9.4, ninja: 8.2 },
  { category: 'Frozen crisp speed', weight: 10, cosori: 8.8, ninja: 9.3 },
  { category: 'Quiet kitchen', weight: 10, cosori: 9.0, ninja: 7.8 },
  { category: 'Cleaning', weight: 8, cosori: 8.6, ninja: 8.3 },
  { category: 'Warranty', weight: 7, cosori: 8.8, ninja: 7.0 },
  { category: 'Glass / no coating', weight: 5, cosori: 2.0, ninja: 9.8 },
  { category: 'Counter space', weight: 5, cosori: 8.8, ninja: 7.9 },
  { category: 'Electricity cost', weight: 5, cosori: 8.8, ninja: 8.8 },
];

function weighted(rows: typeof scorecard, key: 'cosori' | 'ninja') {
  const totalWeight = rows.reduce((sum, r) => sum + r.weight, 0);
  return rows.reduce((sum, r) => sum + r.weight * r[key], 0) / totalWeight;
}

function marginText(cosori: number, ninja: number) {
  if (cosori === ninja) return 'Tie +0.0';
  const winner = cosori > ninja ? 'Cosori' : 'Ninja';
  const diff = Math.abs(cosori - ninja);
  const pct = (diff / Math.min(cosori, ninja)) * 100;
  return `✓ Winner: ${winner} +${diff.toFixed(1)} · +${pct.toFixed(1)}%`;
}

function WinnerPill({ candidate, children }: { candidate: Candidate; children: ReactNode }) {
  return (
    <a
      className="winner-tag winner-pill-link" href={candidate.href} target="_blank" rel="nofollow sponsored noopener"
      title={`Check the current Amazon price for the ${candidate.name} — opens Amazon in a new tab (affiliate link)`}
    >
      {children}
    </a>
  );
}

function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  const box = (title: string, sub: string, items: string[], color: string, mark: string) => (
    <section title={`${title} — ${sub}`} style={{ background: '#ffffff', border: '1px solid #e7ded0', borderRadius: '20px', boxShadow: '0 14px 34px rgba(23,19,15,0.10)', padding: '1.375rem', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6875rem' }}>
        <span aria-hidden="true" style={{ color, border: `2px solid ${color}`, borderRadius: '50%', width: '2.125rem', height: '2.125rem', display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0, background: '#ffffff' }}>{mark}</span>
        <div style={{ minWidth: 0 }}>
          <h4 style={{ color, margin: 0, fontSize: '1.0625rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.125rem', lineHeight: 1.2 }}>{title}</h4>
          <p style={{ margin: '0.1875rem 0 0', color: '#8a7d6b', fontSize: '0.84375rem', lineHeight: 1.35 }}>{sub}</p>
        </div>
        <span title={`${items.length} points`} style={{ marginLeft: 'auto', color, border: `1.5px solid ${color}`, borderRadius: '999px', padding: '0.1875rem 0.6875rem', fontSize: '0.78125rem', fontWeight: 800, whiteSpace: 'nowrap', background: '#ffffff' }}>{items.length} points</span>
      </div>
      <div aria-hidden="true" style={{ width: '3.5rem', height: '0.25rem', borderRadius: '999px', background: color, marginTop: '0.625rem' }} />
      <ul style={{ listStyle: 'none', margin: '0.875rem 0 0', padding: 0 }}>
        {items.map((item) => (
          <li key={item} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.55rem', lineHeight: 1.5 }}>
            <span aria-hidden="true" style={{ color, border: `1.5px solid ${color}`, borderRadius: '50%', width: '1.35rem', height: '1.35rem', display: 'grid', placeItems: 'center', fontSize: '0.75rem', fontWeight: 900, flexShrink: 0, marginTop: '0.15rem' }}>{mark}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <div aria-label="Pros and cons" title="Pros and cons" style={{ display: 'grid', gap: '1.125rem', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', alignItems: 'start', margin: '1.25rem 0' }}>
      {box('Pros', 'The good stuff', pros, '#16a34a', '✓')}
      {box('Cons', 'The trade-offs', cons, '#dc2626', '✕')}
    </div>
  );
}

function ElectricityTable({ candidate }: { candidate: Candidate }) {
  const rate = 0.1864;
  const duty = 0.75;
  const kwh = (mins: number) => (candidate.watts / 1000) * (mins / 60) * duty;
  const cents = (mins: number) => `${(kwh(mins) * rate * 100).toFixed(1)}¢`;
  const rows: [string, string, string][] = [
    ['15-minute cook', `${kwh(15).toFixed(2)} kWh`, cents(15)],
    ['30-minute cook', `${kwh(30).toFixed(2)} kWh`, cents(30)],
    ['60-minute cook', `${kwh(60).toFixed(2)} kWh`, cents(60)],
    ['30 min daily, 1 month', `${(kwh(30) * 30).toFixed(1)} kWh`, `$${(kwh(30) * 30 * rate).toFixed(2)}`],
    ['30 min daily, 1 year', `${(kwh(30) * 365).toFixed(0)} kWh`, `$${(kwh(30) * 365 * rate).toFixed(2)}`],
  ];
  return (
    <div>
      <h4 className="article-h4">Electricity cost table — {candidate.name} ({candidate.watts.toLocaleString()}W)</h4>
      <div style={{ overflowX: 'auto' }}>
        <table title={`Electricity cost for ${candidate.name}`} className="article-table electricity-table" aria-label={`${candidate.name} electricity cost table`}>
          <thead><tr><th>Cooking time</th><th>Electricity used (est.)</th><th>Cost at 18.64¢/kWh</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td><strong>{r[2]}</strong></td></tr>)}</tbody>
        </table>
      </div>
      <p className="electricity-note">Planning estimate at the US average 18.64¢/kWh (EIA, October 2026) with the element cycling at about 75% duty. At full rated power a 20-minute cook costs roughly 9.3–10.9¢ across this guide. Swap in your own bill rate for your exact number.</p>
    </div>
  );
}

function CandidateReview({ candidate, winner }: { candidate: Candidate; winner: boolean }) {
  return (
    <section id={candidate.id} aria-label={`${candidate.name} review`}>
      <h3 className="article-h3">{winner ? '✓ Winner review' : 'Runner-up review'}: {candidate.name} — {candidate.score.toFixed(1)}/10</h3>
      {candidate.verdict.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      <p><strong>Buy this if</strong> {candidate.buyIf}</p>
      <p><strong>Skip this if</strong> {candidate.skipIf}</p>
      <ProsCons pros={candidate.pros} cons={candidate.cons} />
      <p className={winner ? 'buybox-id winner' : 'buybox-id runner'} title={`This buy box is for the ${candidate.name}`}>
        {winner ? '✓ WINNER buy box' : 'Runner-up buy box'} — this price and Amazon button are for the <strong>{candidate.name}</strong> ({candidate.score.toFixed(1)}/10)
      </p>
      <AwardBuyBox
        name={candidate.name} image={candidate.image} imageAlt={candidate.alt} badge={`${winner ? '✓ Winner' : 'Runner-Up'} — ${candidate.name}`} score={candidate.score}
        summary={candidate.summary} price={candidate.price} priceLabel={candidate.priceLabel}
        href={candidate.href} buyLabel={`Check ${candidate.short} price on Amazon`}
        note={`${candidate.priceNote} We may earn a commission if you buy through our links, at no extra cost to you.`}
        reviewHref={candidate.reviewHref} reviewLabel={candidate.reviewLabel}
      />
      {candidate.sections.map((s) => (
        <div key={s.h}>
          <h4 className="article-h4">{s.h}</h4>
          <p>{s.p}</p>
        </div>
      ))}
      <h4 className="article-h4">How to use the {candidate.short} — 5 steps</h4>
      <ol className="howto-steps">{candidate.howTo.map((step) => <li key={step}>{step}</li>)}</ol>
      <ElectricityTable candidate={candidate} />
      <h4 className="article-h4">Specifications — {candidate.name}</h4>
      <div style={{ overflowX: 'auto' }}>
        <table title={`Specifications for ${candidate.name}`} className="article-table" aria-label={`${candidate.name} specifications`}>
          <tbody>{candidate.specs.map((s) => <tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

function VsCard({ candidate, winner }: { candidate: Candidate; winner: boolean }) {
  return (
    <div className={winner ? 'vs-card winner' : 'vs-card'} title={`${candidate.name} — battle candidate`}>
      <p style={{ margin: '0 0 .5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.12em', fontSize: '.8rem', color: candidate.brand === 'Cosori' ? '#0f766e' : '#c2410c' }}>
        Candidate {candidate.brand === 'Cosori' ? 'A' : 'B'} · {candidate.brand} {winner ? <WinnerPill candidate={candidate}>✓ Winner — check price</WinnerPill> : <span className="runner-tag">Runner-Up</span>}
      </p>
      <img src={candidate.image} alt={candidate.alt} title={candidate.alt} width={1200} height={900} loading="lazy" />
      <h3 style={{ margin: '.9rem 0 .35rem', fontSize: '1.3rem', lineHeight: 1.2 }}>{candidate.name}</h3>
      <p style={{ margin: '0 0 .7rem', fontWeight: 800 }}>{candidate.role}</p>
      <ul style={{ margin: '0 0 .7rem 1.1rem' }}>{candidate.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      <p style={{ margin: '0 0 .7rem' }}><strong>Watch:</strong> {candidate.watch}</p>
      <p style={{ margin: 0 }}><strong style={{ fontSize: '1.5rem' }}>{candidate.score.toFixed(1)}/10</strong> battle score · <strong>{candidate.price}</strong></p>
      <p style={{ margin: '.25rem 0 0', fontSize: '.88rem', color: '#6b5f4f' }}>{candidate.priceLabel}</p>
    </div>
  );
}

function BattleBuyCard({ candidate, opponent, battle, winner }: { candidate: Candidate; opponent: Candidate; battle: Battle; winner: boolean }) {
  return (
    <div className={winner ? 'battle-buy winner' : 'battle-buy runner'} title={`${winner ? 'Winner' : 'Runner-up'} buy box: ${candidate.name}`}>
      <p className="bb-status">{winner ? `✓ WINNER — Battle ${battle.n} · ${battle.category}` : `Runner-Up — Battle ${battle.n} · ${battle.category}`}</p>
      <a className="bb-media" href={candidate.href} target="_blank" rel="nofollow sponsored noopener" title={`See the ${candidate.name} on Amazon — opens Amazon in a new tab (affiliate link)`} aria-label={`See the ${candidate.name} on Amazon`}>
        <img src={candidate.image} alt={candidate.alt} title={candidate.alt} width={800} height={800} loading="lazy" />
      </a>
      <h3 className="bb-name">{candidate.name}</h3>
      <p className="bb-vs">{winner ? `Beat the ${opponent.name} (${opponent.score.toFixed(1)}/10)` : `Lost to the ${opponent.name} (${opponent.score.toFixed(1)}/10) — still buy it if it fits you`}</p>
      <p className="bb-score"><strong>{candidate.score.toFixed(1)}/10</strong> our score · {(candidate.score / 2).toFixed(1)}/5 stars</p>
      <p className="bb-price-label">{candidate.priceLabel}</p>
      <p className="bb-price">{candidate.price}</p>
      <a
        className="bb-button" href={candidate.href} target="_blank" rel="nofollow sponsored noopener"
        title={`Check the current Amazon price for the ${candidate.name} — opens Amazon in a new tab (affiliate link)`}
      >
        Check {candidate.short} price on Amazon →
      </a>
      <p className="bb-note">This button is for the {candidate.name} only. We may earn a commission, at no extra cost to you.</p>
    </div>
  );
}

function BattleSection({ battle }: { battle: Battle }) {
  const winner = battle.winnerBrand === 'Cosori' ? battle.cosori : battle.ninja;
  const runner = battle.winnerBrand === 'Cosori' ? battle.ninja : battle.cosori;
  const diff = Math.abs(winner.score - runner.score);
  const pct = (diff / runner.score) * 100;
  return (
    <section id={battle.id} aria-label={`Battle ${battle.n} of 4: ${battle.category}`}>
      <div className="battle-head">
        <p className="bh-eyebrow">Battle {battle.n} of 4 · {battle.category}</p>
        <div className="battle-progress" aria-label={`Progress: battle ${battle.n} of 4`}>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={i < battle.n ? 'done' : i === battle.n ? 'now' : ''} title={`Battle ${i} of 4${i < battle.n ? ' — done' : i === battle.n ? ' — you are here' : ''}`}>{i < battle.n ? '✓' : i}</span>
          ))}
          <span style={{ width: 'auto', height: 'auto', background: 'transparent', color: '#d8cfc4', fontWeight: 800 }}>{battle.n * 25}% through the battles</span>
        </div>
        <h2>Battle {battle.n}: {battle.category}</h2>
        <p><strong>Question:</strong> {battle.question}</p>
        <p><strong>You are here:</strong> Battle {battle.n} of 4 → {battle.category} → {battle.cosori.short} vs {battle.ninja.short}.{battle.nextLabel ? ` Next after this: ${battle.nextLabel}.` : ' This is the final battle.'}</p>
      </div>

      <div className="vs-grid">
        <VsCard candidate={battle.cosori} winner={battle.winnerBrand === 'Cosori'} />
        <div className="vs-circle" aria-hidden="true">VS</div>
        <VsCard candidate={battle.ninja} winner={battle.winnerBrand === 'Ninja'} />
      </div>

      <div className="winner-box" title={`Winner of Battle ${battle.n}: ${winner.name}`}>
        <p className="wb-label">✓ Winner — Battle {battle.n} · {battle.category}</p>
        <p className="wb-name">{winner.name} — {winner.score.toFixed(1)}/10</p>
        <a className="margin-pill winner-pill-link" href={winner.href} target="_blank" rel="nofollow sponsored noopener" title={`Check the current Amazon price for the ${winner.name} — opens Amazon in a new tab (affiliate link)`}>Beats {runner.short} {runner.score.toFixed(1)}/10 by +{diff.toFixed(1)} points (+{pct.toFixed(1)}%) — check {winner.short} price</a>
        <p>{battle.winnerReason}</p>
      </div>

      <h3 className="article-h3">Buy either candidate — Battle {battle.n}: {battle.cosori.short} vs {battle.ninja.short}</h3>
      <p>Two separate Amazon buttons, clearly labelled. Green is the winner. Dashed orange is the runner-up. Check the model name on the button before you click.</p>
      <div className="battle-buy-grid">
        <BattleBuyCard candidate={winner} opponent={runner} battle={battle} winner />
        <BattleBuyCard candidate={runner} opponent={winner} battle={battle} winner={false} />
      </div>

      <h3 className="article-h3">Battle {battle.n} proof: why {battle.winnerBrand} wins {battle.category}</h3>
      <div style={{ overflowX: 'auto' }}>
        <table title={`Battle ${battle.n} proof table`} className="article-table" aria-label={`Battle ${battle.n} proof`}>
          <thead><tr><th>Test</th><th>Cosori {battle.cosori.short}</th><th>Ninja {battle.ninja.short}</th><th>Winner + margin</th></tr></thead>
          <tbody>
            {battle.proof.map((row) => (
              <tr key={row.test}><th scope="row">{row.test}</th><td>{row.cosori}</td><td>{row.ninja}</td><td>{row.winner.includes('Cosori') ? <WinnerPill candidate={battle.cosori}>{row.winner}</WinnerPill> : row.winner.includes('Ninja') ? <WinnerPill candidate={battle.ninja}>{row.winner}</WinnerPill> : <span className="winner-tag">{row.winner}</span>}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="runner-box" title={`Runner-up guidance: ${runner.name}`}>
        <p style={{ margin: 0 }}><strong>Runner-up, still buy it if it fits you:</strong> {battle.runnerReason}</p>
      </div>

      <h3 className="article-h3">Cooking times for Battle {battle.n} ({battle.category})</h3>
      <div style={{ overflowX: 'auto' }}>
        <table title={`Cooking times for Battle ${battle.n}`} className="article-table" aria-label={`Battle ${battle.n} cooking times`}>
          <thead><tr><th>Food</th><th>Temperature</th><th>Time</th><th>Buyer note</th></tr></thead>
          <tbody>
            {battle.cooking.map((row) => (
              <tr key={row.food}><th scope="row">{row.food}</th><td>{row.temp}</td><td><strong>{row.time}</strong></td><td>{row.note}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Starting ranges for one layer, not overcrowded. Thickness and load move times more than brand does. Chicken is done at 165°F and fish at 145°F inside — use a thermometer, not the timer.</p>

      <CandidateReview candidate={winner} winner />
      <CandidateReview candidate={runner} winner={false} />

      <div className="battle-done">
        <strong>✓ Battle {battle.n} of 4 done: {battle.category} winner = {winner.short}</strong>
        <span>
          <a href="#battle-map" title="Back to the battle map">Battle map</a>
          {battle.nextLabel ? <> {' · '} <a href={`#battle-${battle.n + 1}-${['', 'single-basket', 'dual-two-foods', 'glass-no-coating', 'budget-small'][battle.n + 1]}`} title={`Next: ${battle.nextLabel}`}>Next: {battle.nextLabel} →</a></> : <> {' · '} <a href="#final-verdict" title="Go to the final verdict">Final verdict →</a></>}
        </span>
      </div>
    </section>
  );
}

export default function NinjaVsCosoriPage() {
  const allCosori = weighted(scorecard, 'cosori');
  const allNinja = weighted(scorecard, 'ninja');
  const singleRows = scorecard.filter((r) => r.category !== 'Two separate foods' && r.category !== 'Glass / no coating');
  const singleCosori = weighted(singleRows, 'cosori');
  const singleNinja = weighted(singleRows, 'ninja');
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Ninja vs Cosori Air Fryer 2027: Which One Is Better?',
    description: 'Ninja vs Cosori air fryer 2027: 4 clear battles, 8 models, winner by need, scorecard margins, cooking times, electricity cost and dated US prices.',
    author: { '@type': 'Organization', name: 'AirFryersBuy.com' },
    publisher: { '@type': 'Organization', name: 'AirFryersBuy.com' },
    mainEntityOfPage: 'https://airfryersbuy.com/ninja-vs-cosori-air-fryer',
    image: 'https://airfryersbuy.com/images/ninja-vs-cosori-air-fryer/ninja-vs-cosori-featured.webp',
  };
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Ninja vs Cosori air fryer battle winners 2027',
    itemListElement: battles.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${b.category} winner: ${(b.winnerBrand === 'Cosori' ? b.cosori : b.ninja).name}`,
    })),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
      { '@type': 'ListItem', position: 2, name: 'Ninja vs Cosori Air Fryer', item: 'https://airfryersbuy.com/ninja-vs-cosori-air-fryer' },
    ],
  };

  return (
    <article className="article mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Ninja vs Cosori Air Fryer' }]} />
      <p className="eyebrow mt-6 text-accent">Brand Battle · USA · Updated 23 Dec 2026</p>
      <h1 className="display mt-3 text-4xl leading-none sm:text-6xl">Ninja vs Cosori Air Fryer: Which One Is Better?</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        Ninja or Cosori — which air fryer should you actually buy? This guide answers in 10 seconds, then proves it in 4 clear category battles with 8 candidates: one Cosori and one Ninja in every battle, a green WINNER box in every battle, and exact score margins so you always know who won, by how much, and whether that winner fits your kitchen.
      </p>

      <figure className="featured-hero">
        <img src="/images/ninja-vs-cosori-air-fryer/ninja-vs-cosori-featured.webp" alt="Ninja vs Cosori air fryer 2027 — TurboBlaze, DZ901 and Crispi Pro battle winners" title="Ninja vs Cosori Air Fryer 2027 — which one is better?" width={1920} height={1080} loading="eager" fetchPriority="high" />
        <figcaption className="image-title">Ninja vs Cosori Air Fryer 2027 — which one is better?</figcaption>
      </figure>

      <div className="verdict-box" title="Short answer: Ninja vs Cosori">
        <p><strong>Short answer:</strong> Buy <strong>Cosori TurboBlaze 6-qt</strong> if you want one basket for most meals. Buy <strong>Ninja</strong> if you need two truly separate drawers or a glass basket.</p>
        <p>Prices checked 23 Dec 2026 in maker stores unless labelled otherwise. Recheck exact model, color and seller before you buy. Scores are our editorial battle scores from the research behind this guide — not lab measurements and not fake hands-on testing.</p>
      </div>

      <h2 className="article-h2">Winner by need — read your row, buy with confidence</h2>
      <div style={{ overflowX: 'auto' }}>
        <table title="Ninja vs Cosori winner by need" className="article-table" aria-label="Winner by need">
          <thead><tr><th>Your need</th><th>Winner</th><th>Why</th></tr></thead>
          <tbody>
            <tr><th scope="row">Most homes, one basket</th><td><WinnerPill candidate={battles[0].cosori}>✓ Winner: Cosori TurboBlaze · $89.99</WinnerPill></td><td>Wider flat floor, quieter, 90–450°F</td></tr>
            <tr><th scope="row">Two foods, separate</th><td><WinnerPill candidate={battles[1].ninja}>✓ Winner: Ninja DZ901</WinnerPill></td><td>Two drawers, two heaters, no steam crossover</td></tr>
            <tr><th scope="row">Glass, no coating</th><td><WinnerPill candidate={battles[2].ninja}>✓ Winner: Ninja Crispi Pro</WinnerPill></td><td>Cosori has no true glass basket</td></tr>
            <tr><th scope="row">Budget / small kitchen</th><td><WinnerPill candidate={battles[3].cosori}>✓ Winner: Cosori Pro LE · $89.99</WinnerPill></td><td>More room and 450°F heat than the Ninja budget pick</td></tr>
            <tr><th scope="row">Frozen food every day</th><td><WinnerPill candidate={battles[0].ninja}>✓ Winner: Ninja AF181</WinnerPill></td><td>Fixed 450°F Max Crisp and simple buttons</td></tr>
            <tr><th scope="row">One huge batch / whole chicken</th><td><WinnerPill candidate={battles[1].cosori}>✓ Winner: Cosori TwinFry</WinnerPill></td><td>Divider out equals one 9-qt basket</td></tr>
          </tbody>
        </table>
      </div>
      <p>Battle score: <strong>Cosori wins 2 battles. Ninja wins 2 battles.</strong> The right brand depends on the job — that is why every category below gets its own clear winner instead of one confusing overall crown.</p>

      <nav id="battle-map" className="battle-map" aria-label="Battle map">
        {battles.map((b) => (
          <a key={b.id} href={`#${b.id}`} title={`Jump to Battle ${b.n} of 4: ${b.category}`}>
            <b>Battle {b.n} of 4 · {b.category}</b>
            {b.cosori.short} vs {b.ninja.short} · <span className="bm-win">✓ Winner: {b.winnerBrand}</span>
          </a>
        ))}
      </nav>

      <h2 className="article-h2">Start here: the whole article on one table</h2>
      <p>4 battles · 8 candidates · no confusion. Read only your row if you already know your need. Read all four battles if you want the full brand verdict.</p>
      <div style={{ overflowX: 'auto' }}>
        <table title="All 4 battles and 8 candidates" className="article-table" aria-label="Candidate map">
          <thead><tr><th>Battle</th><th>Category question</th><th>Cosori candidate</th><th>Ninja candidate</th><th>Winner</th></tr></thead>
          <tbody>
            {battles.map((b) => {
              const winner = b.winnerBrand === 'Cosori' ? b.cosori : b.ninja;
              const runner = b.winnerBrand === 'Cosori' ? b.ninja : b.cosori;
              return (
                <tr key={b.id}>
                  <th scope="row">{b.n} of 4 · {b.category}</th>
                  <td>{b.question}</td>
                  <td>{b.cosori.name}<br />{b.cosori.score.toFixed(1)}/10 · {b.cosori.price}</td>
                  <td>{b.ninja.name}<br />{b.ninja.score.toFixed(1)}/10 · {b.ninja.price}</td>
                  <td><WinnerPill candidate={winner}>✓ Winner: {winner.name} +{Math.abs(winner.score - runner.score).toFixed(1)} points</WinnerPill></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 className="article-h2">Brand scorecard: both scores, exact margins</h2>
      <p>Every category shows both brands, the winner in a green box, and the margin in points and percent. Weights add to 100%. Scores are editorial weighted scores from the research — competitor and expert testing, owner complaint patterns, official specifications, dated prices and warranty terms — not lab measurements by us.</p>
      <div style={{ overflowX: 'auto' }}>
        <table title="Ninja vs Cosori brand scorecard with margins" className="article-table" aria-label="Brand scorecard">
          <thead><tr><th>Category (weight)</th><th>Cosori</th><th>Ninja</th><th>Winner + margin</th></tr></thead>
          <tbody>
            {scorecard.map((row) => (
              <tr key={row.category} className="score-row">
                <th scope="row">{row.category} ({row.weight}%)</th>
                <td><strong style={{ color: '#0f766e' }}>{row.cosori.toFixed(1)}/10</strong><div className="bar"><i style={{ width: `${row.cosori * 10}%`, background: '#0f766e' }} /></div></td>
                <td><strong style={{ color: '#c2410c' }}>{row.ninja.toFixed(1)}/10</strong><div className="bar"><i style={{ width: `${row.ninja * 10}%`, background: '#c2410c' }} /></div></td>
                <td><span className="winner-tag">{row.category === 'Glass / no coating' ? '✓ Winner: Ninja +7.8 · only true glass' : marginText(row.cosori, row.ninja)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="winner-box" title="Scorecard verdict">
        <p className="wb-label">✓ Scorecard verdict — read both numbers</p>
        <p className="wb-name">All needs: Ninja {allNinja.toFixed(2)} vs Cosori {allCosori.toFixed(2)}</p>
        <span className="margin-pill">Ninja +{(allNinja - allCosori).toFixed(2)} points (+{(((allNinja - allCosori) / allCosori) * 100).toFixed(1)}%) — because dual drawers and glass count</span>
        <p>Single-basket buyer, with dual and glass removed: <strong>Cosori {singleCosori.toFixed(2)} vs Ninja {singleNinja.toFixed(2)}</strong> — Cosori +{(singleCosori - singleNinja).toFixed(2)} points (+{(((singleCosori - singleNinja) / singleNinja) * 100).toFixed(1)}%). Margin formula: winner score minus runner-up score, divided by the runner-up score. Even a 0.1-point gap is shown, so you can see exactly how close each call is.</p>
      </div>

      <h2 className="article-h2">Brand Pros and Cons: the good stuff and the trade-offs</h2>
      <div style={{ display: 'grid', gap: '1.125rem', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', alignItems: 'start' }}>
        <div>
          <h3 className="article-h3">Ninja — brand verdict</h3>
          <ProsCons
            pros={['Best true dual drawers in this guide', 'Only true glass option', 'Strong frozen-food crisping', 'Replacement baskets are easy to find']}
            cons={['Louder fans and beeps', 'Higher prices in most battles', '1-year US warranty', 'Coating peeling complaints on dual models']}
          />
        </div>
        <div>
          <h3 className="article-h3">Cosori — brand verdict</h3>
          <ProsCons
            pros={['Better value in single baskets', 'Quieter, wider square baskets', 'Strong budget range', '2-year warranty wording']}
            cons={['No true glass model', 'TwinFry divider is not separate drawers', 'Coating version can vary by SKU', 'Warranty state coverage needs confirming']}
          />
        </div>
      </div>
      <div className="honesty-box" title="Shared coating warning">
        <p><strong>Honest shared warning:</strong> coating peeling complaints exist for both brands. Hand-wash with a soft sponge, use silicone utensils, and replace flaking baskets instead of cooking on exposed metal.</p>
      </div>

      {battles.map((battle) => <BattleSection key={battle.id} battle={battle} />)}

      <section id="final-verdict" aria-label="Final verdict">
        <h2 className="article-h2">Ninja vs Cosori: final answer by category</h2>
        <div className="winner-box" title="Final verdict">
          <p className="wb-label">✓ Final verdict</p>
          <p className="wb-name">Cosori for one basket. Ninja for dual drawers and glass.</p>
          <p>Most homes should buy the Cosori TurboBlaze 6-qt at $89.99 in Dark Gray. Families cooking a main plus a side should buy the Ninja DZ901 at $199.99, or a verified DZ950 deal if one is live. Coating avoiders should buy the Ninja Crispi Pro from $249.99 by color. Small kitchens should buy the Cosori Pro LE at $89.99 — unless the TurboBlaze fits, because at the same price it is the better machine.</p>
        </div>
        <p>Answer four questions and the brand chooses itself. How many people eat most nights? One basket or two foods at once? Does a coated basket bother you? What fits your counter and your budget? If your answers point to one wide quiet basket, you are a Cosori buyer. If they point to separate drawers or glass, you are a Ninja buyer. Anyone who tells you one brand wins everything is selling something.</p>
        <p>
          Keep reading:{' '}
          <Link href="/best-air-fryers-usa" title="Best air fryers USA 2027 — top picks with US prices" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best USA ranking</Link>{' · '}
          <Link href="/best-dual-basket-air-fryer" title="Best dual basket air fryer — two baskets with sync cooking" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Dual Basket guide</Link>{' · '}
          <Link href="/best-glass-air-fryer" title="Best glass air fryer 2027 — non-toxic picks without PFAS coating" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Glass guide</Link>{' · '}
          <Link href="/best-ninja-air-fryer" title="Best Ninja air fryer — every Ninja model ranked" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Best Ninja guide</Link>{' · '}
          <Link href="/best-budget-air-fryer" title="Best budget air fryer — best value picks under $100" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Budget guide</Link>{' · '}
          <Link href="/best-air-fryer-for-family-of-4" title="Best air fryer for a family of 4" className="font-bold text-ink underline underline-offset-4 hover:text-accent">Family of 4 guide</Link>
        </p>
      </section>

      <h2 className="article-h2">Frequently asked questions</h2>
      <Faq items={faqs} withJsonLd />

      <h2 className="article-h2">How we scored this battle</h2>
      <p>
        Research was done in three steps before writing: competitors, current USA models and dated maker-store prices; owner complaints and cooking evidence for coating, noise, cleaning, wings, fries and salmon; then official specifications, electricity calculations and cooking-time ranges. Expert results from TechGearLab, RTINGS, Wirecutter and Tom&apos;s Guide are attributed where used and they sometimes disagree — that disagreement is explained by food type instead of hidden. Amazon product pages, Reddit threads and YouTube videos were not directly read in this pass and are not claimed as checked. No hands-on or lab testing is claimed.
      </p>
      <p>
        Before buying, recheck every price, color, seller and model code; TurboBlaze color pricing and coating wording; DZ950 deal status; Crispi Pro color pricing; Iconic warranty term; and AF101 seller and warranty. Real HD product photos are used for every candidate, each image once, with no AI lookalikes and no substitute models.
      </p>
      <AffiliateNote />
    </article>
  );
}
