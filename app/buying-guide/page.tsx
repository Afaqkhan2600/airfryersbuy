import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = siteMetadata({
  title: 'Air Fryer Buying Guide — Size, Dual vs Single, How Much to Spend',
  description:
    'How to choose an air fryer: what size you need, dual vs single basket, what to spend, and the mistakes to avoid. Plain English, no jargon.',
  path: '/buying-guide',
});

const SECTIONS: { n: string; title: string; body: string[] }[] = [
  {
    n: '01',
    title: 'What size do you need?',
    body: [
      'Size is the decision most buyers get wrong, and it is the one that matters most. A basket that is too small does not just cook less food — it cooks worse food. Food piled in two layers steams instead of crisps, because the hot air cannot reach the middle. A basket that is too big wastes worktop space and electricity, and a half-empty drawer still takes the same time to heat. Buy for the meal you cook most often, in a single layer, not for the biggest meal you might cook once a year.',
      'For one person, 2–4 litres (2–4 qt) is plenty. In the USA the Dash Tasti-Crisp at 2.6 qt cooks a full single meal without batches, and a 2-qt basket still handles one portion of chips or chicken. In the UK, a compact single drawer in that range covers one person easily. Below 2 litres / 2 quarts you will usually have to cook in two batches, even for one person, if you want a main and a side.',
      'For two people, look for 4–6 litres (5–6 qt). That covers two portions of chips, two chicken breasts or two pieces of fish in one go. Good examples from our ranked lists are the Ninja AF141 at 5 qt, the Cosori TurboBlaze 6-Qt and the Instant Vortex Plus 6-Qt in the USA, and the Cosori TurboBlaze 6L, the Philips 5000 Series HD9280 at 6.2L and the Ninja AF160UK at 5.2L in the UK. A wide, shallow basket holds more food in one layer than a tall, narrow one, so check the basket shape, not just the headline number.',
      'For a family of four, you need 6 litres or more in a single drawer, or 7.6–9.5 litres (8–10 qt) in a dual drawer. A 6 to 6.5-litre single handles one food at a time — the Cosori TurboBlaze 6-Qt, the Ninja AF181 at 6.5 qt and the Instant Vortex Plus 6-Qt all do this. But if dinner is a main and a side that both need to be hot together, a dual drawer is the comfortable choice: the Instant Vortex Plus Dual at 7.6L is the minimum in the UK, and the Ninja AF400UK or Ninja SL400UK at 9.5L, or the Ninja DualZone DZ901 at 10 qt in the USA, are the picks that actually fit a family meal in one cook.',
      'For five or more people, or for batch cooking, buy 9 litres or more dual, or 10 litres or more for large families. A single 6-qt basket means cooking in shifts. For a whole chicken you need 6–8 litres (5–6 qt), and the weight each drawer can take matters more than the total litres. And before you buy anything, measure your worktop. Air fryers are bigger outside than the litres suggest, and they need a gap behind them for hot air to escape — the Cosori manual asks for 5 inches of clearance above, and the DZ901 needs about 17 inches of depth plus rear vent room. Check width, depth and height, and remember the cupboards above.',
    ],
  },
  {
    n: '02',
    title: 'Dual basket or single?',
    body: [
      'Buy a single basket if you cook one thing at a time, cook for one to three people, want the lowest cost, the least worktop space and the simplest controls. A single basket is cheaper, smaller and just as good at crisping as a dual — often better, because its basket is wider. Serious Eats found each dual basket only about 6 to 6.5 inches wide, against about 10 inches for its top single basket, and 1 lb of fries undercooked in a dual basket after 20 minutes.',
      'Buy a dual basket, 8 quarts / 7.6 litres or more, if you cook a main and a side together most nights, feed three or more people, or want two temperatures and times finishing together with a Smart Finish or Sync function. That is the genuine reason dual-zone models exist: chicken in one drawer and chips in the other, both ready at the same time. If the second drawer would sit empty most nights, it is an expensive empty space — a good single basket is usually enough, and $40 to $60 / £40 to £60 cheaper.',
      'There is one more dual option worth knowing about: stacked duals, like the Ninja SL400UK, stack two drawers vertically instead of side by side. They save width — the SL400UK is only 28cm wide — but they are tall, 38.5cm, so they may not fit under low cupboards. Check the height before you buy a stacked model.',
    ],
  },
  {
    n: '03',
    title: 'Basket or oven-style?',
    body: [
      'Most air fryers are basket fryers: a small, fast, hot box with a drawer you pull out. Oven-style fryers, like the Tower T17102 in the UK and the Breville Smart Oven Air Fryer Pro in the USA, are mini ovens with a door that opens down, racks and trays inside. They can do more — toast, bake, roast a whole chicken, cook on two levels — but they are bigger, heavier and slower to clean.',
      'For most buyers, a basket fryer is the better buy. It heats faster, crisps better in a single layer, and the drawer goes in the dishwasher on most models. Buy oven-style only if you specifically want an oven replacement — for example, if you want to bake and toast as well as air fry, or you regularly cook for a crowd on two racks. And check the cleaning first: the Tower T17102 has no dishwasher-safe parts at all, and the Breville’s parts are not dishwasher-safe either, while the baskets and crisper plates on most Ninja, Cosori and Instant models are.',
    ],
  },
  {
    n: '04',
    title: 'How much should you spend?',
    body: [
      'Under £80 / $80, excellent budget picks exist. In the UK, the Cosori 5.5L is our budget pick, and the Ninja AF160UK at around £99 is just above this band. In the USA, the Gourmia GAF486 at about $45 and the Dash Tasti-Crisp at about $60 (Dec 2026 prices) are the cheapest fryers we list that still cook well. Budget fryers crisp fine — what you give up is capacity, a second drawer, a window or a display, not crisping itself.',
      '£80–£150 / $80–$150 is the sweet spot, and it is where most of our top-ranked models sit. The Cosori TurboBlaze 6L at £94.98 and the Cosori TurboBlaze 6-Qt at $89.98, the Instant Vortex Plus at £93–£150 and $79.99–$89.99, the Ninja AF141 at $78.99 and the Ninja AF181 at $98.99 (all Dec 2026 prices) are all in this band. If you only buy one air fryer, buy here.',
      '£150+ / $150+ buys dual-zone flagships and premium ovens: the Ninja AF400UK at £156.79–£159.99 and the SL400UK at £179–£179.99 in the UK, the Ninja DualZone DZ901 at $139.99 and the Ninja Crispi FN101 at $149.95 in the USA. Above that you are paying for capacity, build and extra functions, not better crisping — the Typhur Dome 2 at $386 and the Breville Smart Oven Air Fryer Pro at $399.95 (Dec 2026) are premium buys for people who want a wide flat drawer or a full oven replacement. The Breville at $299.95 was a Black Friday price only, so do not expect to find it at that price in December.',
    ],
  },
  {
    n: '05',
    title: 'What actually matters — temperature, crisping and controls',
    body: [
      'Even browning is the single most important thing a fryer does, and it comes from airflow and temperature, not from the number of presets. Check the maximum temperature: 240°C / 450°F crisps best. The Ninja AF160UK reaches 240°C on Max Crisp, the Ninja AF181 reaches 450°F, and the Cosori TurboBlaze reaches 230°C. At the other end, the Philips HD9280 tops out at 200°C, and the Ninja DualZone DZ901 tops out at 400°F according to its Amazon listing — both still cook well, but they will not crisp quite as hard at the top end.',
      'A window and a light sound like a gimmick until you have used one. The Instant Vortex Plus models have both, so you can see whether the chips are done without opening the drawer and losing heat. The Ninja AF400UK and the Cosori TurboBlaze have no window, and no shake reminder either — you have to remember to shake the basket yourself halfway through. Presets are handy on day one, but most owners end up using manual time and temperature for most cooks, so do not pay extra for a long preset list.',
      'Noise and size are the two things buyers forget to check and then regret. A fryer that lives on the worktop is one you will hear every night — the Cosori TurboBlaze is one of the quieter models, while the Ninja AF400UK measured 60.7dB in tests. And a 9.5L dual fryer is 41.5cm wide and weighs 8.8kg: measure the space, and remember you have to lift the drawer out to clean it.',
    ],
  },
  {
    n: '06',
    title: 'Cleaning — the part nobody checks first',
    body: [
      'You will clean your air fryer after almost every cook, so cleaning matters more than most buyers think. On most Ninja, Cosori and Instant models the basket and crisper plate are dishwasher-safe, which makes daily use easy. But it is not universal: the Tower T17102 has no dishwasher-safe parts at all — food sticks, and owners rate its cleaning 2 out of 5 — and the Breville Smart Oven Air Fryer Pro’s parts are not dishwasher-safe either, because it is an oven with racks, pans and a crumb tray.',
      'Non-stick coatings need care too. Do not use metal utensils or abrasive sponges in the basket, and do not put a hot basket straight under cold water. A small number of Ninja AF400UK owners report the crisper-plate coating peeling, and the DZ901’s drawer coating scratches easily, according to owner feedback in our reviews. If easy cleaning is a priority, check the cleaning section of the review for the model you are considering before you buy.',
    ],
  },
  {
    n: '07',
    title: 'Running costs — what it actually costs to cook',
    body: [
      'Air fryers use a lot of power for a short time, so they are usually cheaper per meal than an oven. In the UK, a typical meal costs 13 to 22 pence in electricity at the Ofgem price cap of 26.32p per kWh (October to December 2026). The formula is kilowatts × hours × 26.32p. A 2,470W Ninja at full power costs 65p per hour at most, so a 20-minute cook is about 22p at most — in practice less, because the thermostat cycles off.',
      'In the USA, a typical 20-minute cook costs about 5 to 7 cents at the US average residential rate of 18.16 cents per kWh (EIA, August 2026). The gap between models is only about 1 cent per cook — a 1,500W Ninja Crispi costs about 5.4 cents, a 1,725W Cosori TurboBlaze about 6.3 cents, a 1,800W Breville about 6.5 cents. Batches matter far more than watts: cooking in two batches costs twice as much as cooking in one. At 20 minutes a day, that is about $20 a year. Your rate matters too: the same cook costs about 4 cents in Nevada and about 14 cents in Hawaii.',
    ],
  },
  {
    n: '08',
    title: 'Safety, recalls and model numbers — check before you buy',
    body: [
      'Check the exact model number before you buy, because similar names hide different fryers. The Cosori TurboBlaze 6L is a different model from the Cosori 5.5L, the Ninja AF160UK is a different model from the Ninja AF180UKCP, and the Tower T17102 is a different model from the Tower T17200 Flexi-Drawer. Amazon listings and third-party sellers sometimes mix them up, so match the model number on the listing to the one in our review.',
      'Recalls are rare but real, and they are model-specific. The Cosori recall in 2023 covered older Cosori models only — not the TurboBlaze. The Gourmia GTF7530 was recalled in November 2026, and the Kalorik MAXX has a CPSC warning. If you are buying second-hand or from a marketplace seller, check the model number against the recall lists and buy from a seller you can return it to.',
    ],
  },
  {
    n: '09',
    title: 'Mistakes to avoid',
    body: [
      'Buying too small is the number one regret. A basket that is overcrowded steams instead of crisps, and you end up cooking in two batches every night. Buying too big wastes worktop and electricity, and a huge fryer that never leaves the cupboard is the most expensive fryer of all. Measure first, buy second.',
      'Do not trust a single star rating. Amazon ratings are sometimes pooled across sizes, colours or even different models, so a 4.8-star average may not describe the exact fryer you are buying. Read the ranked scores and the pros and cons on each review — including the cons — and check the expert tests we link to. And do not pay for features you will not use: an app, a dozen presets and a dehydrate mode sound good on the box, but most owners cook with manual time and temperature, a shake halfway through, and a basket that fits in the dishwasher.',
    ],
  },
];

export default function BuyingGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: 'Buying Guide' }]} />
      <p className="eyebrow mt-6 text-accent">Plain English · No jargon</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Air Fryer<br />Buying Guide</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        Nine questions, answered honestly — so you buy the right air fryer the first time.
        Prices below are Dec 2026 snapshots, checked against Amazon listings in our UK and USA
        reviews.
      </p>
      <div className="mt-10 space-y-10">
        {SECTIONS.map((s) => (
          <section key={s.n} className="border-t-2 border-ink pt-6">
            <p className="display text-5xl text-accent">{s.n}</p>
            <h2 className="display mt-3 text-2xl sm:text-3xl">{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-neutral-600">{p}</p>
            ))}
          </section>
        ))}
      </div>
      <div className="mt-12 border-2 border-ink bg-smoke p-6 shadow-hard">
        <h2 className="display text-2xl">Ready to pick one?</h2>
        <p className="mt-2 text-neutral-600">Start with the ranked lists — UK or USA, whichever is yours — or compare every model side by side.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/best-air-fryers-uk" className="bg-ink px-6 py-3 font-extrabold uppercase tracking-wide text-white hover:bg-accent">Best UK →</Link>
          <Link href="/best-air-fryers-usa" className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">Best USA →</Link>
          <Link href="/compare" className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">Compare →</Link>
          <Link href="/how-we-test" className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">How we test →</Link>
          <Link href="/how-to-use-an-air-fryer" className="border-2 border-ink px-6 py-3 font-extrabold uppercase tracking-wide hover:bg-ink hover:text-white">How to use one →</Link>
        </div>
      </div>
      <div className="mt-12">
        <Faq
          items={[
            { q: 'Do air fryers use a lot of electricity?', a: 'No — a typical air fryer uses 1,500–2,400W but cooks much faster than an oven, so it usually costs less per meal. In the UK a typical meal costs 13–22p at the Ofgem cap of 26.32p per kWh (Oct–Dec 2026). In the USA a typical 20-minute cook costs about 5–7 cents at 18.16 cents per kWh (EIA, Aug 2026).' },
            { q: 'Can you put foil or parchment in an air fryer?', a: 'Yes, if it does not block airflow and is weighed down by food. Never use loose foil in a preheating empty basket, and never block the fan.' },
            { q: 'Are air fryers healthier than deep frying?', a: 'Yes — air frying uses up to 70–80% less oil than deep frying for similar crispness, according to manufacturers and independent tests. The food is still fried food, just with far less oil.' },
            { q: 'What size air fryer do I need for a family of 4?', a: '6 litres / 6 quarts or more in a single drawer, or 7.6–9.5 litres / 8–10 quarts in a dual drawer. A single handles one food at a time; a dual lets you cook a main and a side together and have both ready at once.' },
            { q: 'Is a dual air fryer worth it?', a: 'For families who cook a main and a side together most nights, yes. For one or two people who usually cook one dish at a time, a good single basket is usually enough — and $40 to $60 / £40 to £60 cheaper.' },
            { q: 'What is the best air fryer for fries?', a: 'There is no single lab winner. The Ninja AF181 is rated for up to 5 lb of fries at 450°F Max Crisp, the Ninja AF141 had the crispiest fries in Wirecutter’s test, and the Cosori TurboBlaze was TechGearLab’s best for fries and tater tots. See our ranked UK and USA reviews for the full comparison.' },
            { q: 'How do I know if an air fryer has been recalled?', a: 'Check the exact model number — recalls are model-specific. The Cosori 2023 recall covered older models only, not the TurboBlaze. The Gourmia GTF7530 was recalled in November 2026. Check the model number against the recall lists before buying, especially second-hand.' },
          ]}
        />
      </div>
    </div>
  );
}
