import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { Breadcrumbs, AffiliateNote } from '@/components/ui';
import './article.css';

export const metadata: Metadata = siteMetadata({
  title: 'How to Use an Air Fryer (2027) — Setup, First Use & Cooking Guide | AirFryersBuy.com',
  description:
    'How to use an air fryer, from unboxing to your first cook: setup step by step, every type of air fryer, oil, temperatures and times for chicken, chips, fish and vegetables, frozen food and leftovers, cleaning, safety and the 10 mistakes to avoid. Simple words, researched Dec 2026.',
  path: '/how-to-use-an-air-fryer',
  ogImage: 'https://airfryersbuy.com/images/how-to-use-an-air-fryer-featured.webp',
  keywords: [
    'how to use an air fryer',
    'how to use an air fryer for the first time',
    'air fryer setup',
    'air fryer cooking times',
    'air fryer temperature chart',
    'how to clean an air fryer',
    'what can you cook in an air fryer',
    'foods to avoid in air fryer',
    'air fryer preheat',
    'how much oil in air fryer',
    'air fryer frozen food',
    'how to reheat food in air fryer',
    'air fryer mistakes',
    'air fryer safety',
    'types of air fryers',
    'air fryer vs oven',
  ],
});

const faqs = [
  {
    q: 'Do I need to preheat an air fryer?',
    a: 'Most of the time, yes — 3 to 5 minutes at the temperature you will cook at. Food that hits a hot basket and hot air straight away browns and crisps faster, and the cooking times in recipes assume a hot fryer. Preheat matters most for fries, breaded chicken and fish, frozen snacks, burgers and vegetables. You can skip it for food that cooks slowly at a low temperature, like a whole chicken or a cake, and for reheating leftovers, where a cold start is gentler. If your model has a Preheat button, press it and wait for the beep or the “Add Food” message.',
  },
  {
    q: 'How much oil do I put in an air fryer?',
    a: 'About 1 to 2 teaspoons (5 to 10 ml) per batch for most vegetables and lean meat — enough to give the food a light shine, never enough to pool in the basket. Toss the food with the oil in a bowl before it goes in, or use a refillable pump mister or a brush. Fatty food like chicken wings, sausages and frozen breaded food needs no extra oil at all. Never pour oil into the bottom of the basket — it will smoke. And do not use aerosol cooking sprays such as PAM: the propellants and lecithin leave a sticky layer on non-stick coatings that is almost impossible to remove, and Ninja, Cosori and Instant all warn against them.',
  },
  {
    q: 'Can I put foil or parchment paper in an air fryer?',
    a: 'Usually yes, if your manual allows it — but check your manual first, because some makers (KitchenAid and Instant, for example) say no. If you do use them: cut the sheet smaller than the basket floor so air can still flow round the edges, put it in only when the food goes in, and make sure the food weighs it down. Never preheat with an empty sheet of foil or parchment in the basket — the fan will lift it into the heating element, where it can scorch or catch fire. Use perforated parchment or poke holes in a plain sheet, keep parchment below the temperature on its box (usually about 220°C / 425°F), and never use wax paper, which melts and smokes.',
  },
  {
    q: 'What foods should you never put in an air fryer?',
    a: 'Six things earn a no. Wet batter (tempura, beer-battered fish) drips off before it can crisp, because hot air cannot set it the way hot oil does. Loose cheese melts through the basket and burns onto the element — only cook cheese breaded or wrapped. Loose leafy greens like spinach blow around and burn on the element. Popcorn kernels fly into the element and most fryers do not get hot enough to pop them properly. Raw rice, pasta and grains need liquid to cook, which an air fryer cannot hold. And pure liquids and thin runny sauces poured straight into the basket — they drip through, smoke and make a mess.',
  },
  {
    q: 'How do I clean an air fryer?',
    a: 'After every use: unplug it, let it cool for at least 15 to 30 minutes, tip crumbs and grease into the bin (not the sink), then wash the basket, drawer and crisper plate in warm soapy water with a soft sponge. Wipe the inside with a damp cloth and dry everything before you put it back. Deep clean once a month or every 5 to 7 uses: soak stuck-on grease in hot soapy water for 15 to 30 minutes, clean the heating element with a soft brush once it is cold, and wipe the vents. Which? recommends a deep clean at least monthly. Many baskets are dishwasher-safe, but hand washing is gentler on the non-stick coating — check your manual, because some models (the Tower T17102 and the Breville Smart Oven, for example) have parts that are not dishwasher-safe.',
  },
  {
    q: 'Why is my air fryer smoking?',
    a: 'Nine times out of ten it is grease: fat from the food drips through the basket, pools in the drawer and burns. That smoke is white or grey and smells like the food — pause, let it cool, wipe the drawer out, and put 1 to 2 tablespoons of water in the bottom of the drawer before cooking fatty food next time. A faint plastic smell on a brand-new unit is normal burn-off. But blue or black smoke with a burning-plastic or electrical smell is different: stop, unplug it and do not use it again — that is a fault, not food.',
  },
  {
    q: 'Can you cook frozen food in an air fryer without defrosting?',
    a: 'Yes — frozen food is one of the best things about an air fryer. Frozen fries, nuggets, fish fingers, spring rolls and dumplings go straight in from frozen, usually at 200°C (400°F) for 8 to 18 minutes depending on the food. No oil is needed for breaded frozen food. Frozen raw chicken and fish must reach a safe temperature inside — 74°C (165°F) for chicken, 63°C (145°F) for fish — because the coating can look done while the middle is still raw. Frozen breaded chicken products have repeatedly been linked to salmonella outbreaks, so always check with a thermometer.',
  },
  {
    q: 'How long do you cook chicken in an air fryer?',
    a: 'Boneless chicken breast: 190°C (375°F) for 12 to 15 minutes for a 6 oz piece, flip halfway. Boneless thighs: 190°C (380°F) for 18 to 22 minutes. Bone-in thighs and drumsticks: 190°C (380°F) for 22 to 28 minutes. Fresh wings: 200°C (400°F) for 20 to 24 minutes, shake every 5 minutes. A whole 4 lb chicken: 180°C (360°F) for 55 to 65 minutes, breast side down first. Every piece of chicken must reach 74°C (165°F) inside — check the thickest part with a thermometer, because time alone is not safe.',
  },
  {
    q: 'Is an air fryer cheaper to run than an oven?',
    a: 'Usually, for small to medium amounts of food. Which? measured chips at 0.287 kWh in an air fryer against 0.863 kWh in an electric oven — about 8p against 23p at the Ofgem price cap of 26.32p per kWh (Oct–Dec 2026). A roast chicken was 0.54 kWh against 1.157 kWh, and a cake 0.223 kWh against 0.71 kWh. The air fryer wins because its chamber is tiny and it heats up in about 3 minutes instead of 15 to 20. But if you have to cook a family meal in two or three batches, the oven can end up cheaper — one oven cycle beats three air fryer cycles.',
  },
  {
    q: 'When should I replace my air fryer?',
    a: 'When the non-stick coating is chipped or peeling, when it smokes even after a proper deep clean, when it stops heating evenly or trips the power, or when the basket no longer fits tightly. A peeling coating is the clearest sign: food sticks, cleaning gets harder, and flakes can end up in food — stop using a badly peeling basket and replace the basket or the unit. Also check the recall list first: the Cosori 2023 recall covered 21 older models (2018–2022, not the TurboBlaze), and the Gourmia GTF7530 oven was recalled in November 2026. Check your exact model number on cpsc.gov/Recalls.',
  },
];

function ArticleImage({ alt, title, src, priority }: { alt: string; title: string; src?: string; priority?: boolean }) {
  return (
    <div
      className="article-image-placeholder"
      data-alt={alt}
      data-title={title}
      role="img"
      aria-label={alt}
      title={title}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          title={title}
          width={1200}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
      )}
      <span className="image-title">{title}</span>
    </div>
  );
}

export default function HowToUseAnAirFryerPage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Use an Air Fryer (2027) — Setup, First Use & Cooking Guide',
    description: metadata.description,
    author: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    publisher: { '@type': 'Organization', name: 'AirFryersBuy.com', url: 'https://airfryersbuy.com' },
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    mainEntityOfPage: 'https://airfryersbuy.com/how-to-use-an-air-fryer',
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://airfryersbuy.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'How to Use an Air Fryer',
        item: 'https://airfryersbuy.com/how-to-use-an-air-fryer',
      },
    ],
  };

  return (
    <article className="article mx-auto max-w-4xl px-4 py-10" aria-label="How to Use an Air Fryer 2027">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumbs items={[{ label: 'How to Use an Air Fryer' }]} />
      <p className="eyebrow mt-6 text-accent">Guide · Updated Dec 2026 for 2027 · No prices in this guide</p>
      <h1 className="display mt-3 text-4xl leading-none sm:text-6xl">How to Use an Air Fryer</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">
        This is the how to use an air fryer guide — every type of air fryer, setup from the box to
        your first cook, the oil, the temperatures and times, frozen food, cleaning and safety, all
        in simple words.
      </p>

      <ArticleImage
        priority
        src="/images/how-to-use-an-air-fryer-featured.webp"
        alt="How to use an air fryer — a modern basket air fryer on a kitchen worktop with fries and chicken wings"
        title="How to Use an Air Fryer — Setup, First Use and Cooking"
      />
      <p className="text-sm text-neutral-500">
        Researched Dec 2026 from manufacturer manuals, expert tests and buyer experience. Cooking
        times are guidance for a preheated basket air fryer — always check meat with a thermometer.
      </p>

      <div className="verdict-box" aria-label="The short answer">
        <h2 className="article-h3" style={{ marginTop: 0 }}>
          The short answer — in 100 words
        </h2>
        <p>
          An air fryer is a small, powerful fan oven that sits on your worktop. Wash the basket,
          run it empty at 200°C (400°F) for 10 minutes to burn off the factory smell, then cook
          everything in a single layer with a teaspoon or two of oil, shake or flip halfway, and
          set the temperature about 25°F lower than an oven recipe says. Most food cooks at
          175–200°C (350–400°F). Frozen food goes straight in from frozen. Clean the basket after
          every use and deep clean it monthly. That is genuinely most of it — the rest of this
          guide is the detail that makes the difference between soggy and crispy.
        </p>
      </div>

      <nav className="toc" aria-label="In this guide">
        <h2 className="article-h4" style={{ marginTop: 0 }}>
          In this guide
        </h2>
        <ol>
          <li><Link href="#what-is-an-air-fryer">What is an air fryer?</Link></li>
          <li><Link href="#types">Types of air fryers — every type, and how each one is used</Link></li>
          <li><Link href="#setup">Before first use — setup step by step</Link></li>
          <li><Link href="#first-cook">Your first cook — step by step</Link></li>
          <li><Link href="#cooking-chart">How to cook almost anything — temperatures and times</Link></li>
          <li><Link href="#functions">Functions explained — what each button does</Link></li>
          <li><Link href="#oil">Oil — how much, which oil, and what never to use</Link></li>
          <li><Link href="#frozen">Frozen food, leftovers and reheating</Link></li>
          <li><Link href="#foods-to-avoid">Foods to avoid in an air fryer</Link></li>
          <li><Link href="#foil-parchment">Foil, parchment and liners — the rules</Link></li>
          <li><Link href="#accessories">Accessories worth having</Link></li>
          <li><Link href="#cleaning">Cleaning and care — step by step</Link></li>
          <li><Link href="#safety">Safety — smoke, recalls and hot surfaces</Link></li>
          <li><Link href="#running-costs">What does an air fryer cost to run?</Link></li>
          <li><Link href="#mistakes">10 mistakes to avoid</Link></li>
          <li><Link href="#first-recipes">What to cook first — 3 easy recipes</Link></li>
          <li><Link href="#faq">Frequently asked questions</Link></li>
          <li><Link href="#final">The bottom line</Link></li>
        </ol>
      </nav>

      <h2 className="article-h2" id="what-is-an-air-fryer">
        What is an air fryer?
      </h2>
      <p>
        An air fryer is a small countertop oven that cooks with fast-moving hot air. A heating
        element sits at the top, a fan blows the hot air down and around the food, and a thin
        coating of oil on the food browns and crisps in that air. It is not frying in oil — nothing
        is dunked. It is closer to a very small, very powerful convection oven, and that is why it
        cooks faster than a full-size oven: the chamber is only 2 to 10 litres instead of about 70
        litres, so it reaches temperature in about 3 minutes instead of 15 to 20.
      </p>
      <p>
        That small chamber is the whole point, and also the whole limit. Food cooks fast and
        crisps well because the hot air has nowhere else to go — but only if the air can reach
        every surface. Pile food up and the air cannot move, so the food steams instead of crisps.
        Almost every rule in this guide comes back to that one fact: <strong>single layer, space
        between pieces, air moving freely.</strong>
      </p>
      <p>
        Air fryers are best at: chips and fries, roast potatoes, chicken wings and thighs, breaded
        food, frozen snacks, reheating pizza and fried food, and roasting vegetables. They are not
        a replacement for your oven. They do not boil, steam or slow-cook, they cannot hold a big
        family roast in one go, and they are poor at wet food, soups and anything that needs to
        cook in liquid. Use the air fryer for the small, fast, crispy jobs and the oven for the
        big ones.
      </p>
      <div className="callout" aria-label="Air fryer vs oven">
        <h3 className="article-h4" style={{ marginTop: 0 }}>
          Air fryer vs oven — the honest difference
        </h3>
        <p>
          An air fryer and a convection oven use the same idea — a fan moving hot air — but the air
          fryer’s chamber is far smaller and its fan moves air much more forcefully, so it cooks
          faster and browns more aggressively. A good rule from the cooking guides: take an oven
          recipe, lower the temperature by about 25°F (15°C) and cut the time by about 20%. A
          recipe that says 220°C for 25 minutes in the oven becomes about 200°C for 20 minutes in
          the air fryer. Always check the food a few minutes early the first time — every model
          runs slightly hot or cold.
        </p>
      </div>

      <h2 className="article-h2" id="types">
        Types of air fryers — every type, and how each one is used
      </h2>
      <p>
        Every air fryer falls into two big families — basket and oven — and then splits into
        smaller types inside each one. The type changes how you load it, how you shake it, and
        what it is good at, so here is each one in plain words.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Typical size</th>
            <th>Best for</th>
            <th>Watch out for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Single basket (drawer)</td><td>2–8 qt / 2–7 L</td><td>Everyday cooking, couples, small kitchens</td><td>One batch at a time; shake to cook evenly</td></tr>
          <tr><td>Dual basket (side by side)</td><td>6–10 qt total</td><td>Families — main and side together</td><td>Wide footprint; each basket is narrower</td></tr>
          <tr><td>Stacked dual basket</td><td>9–10 qt total</td><td>Families with narrow worktops</td><td>Tall — check height under cabinets</td></tr>
          <tr><td>Oven-style (racks, glass door)</td><td>10–30 qt</td><td>Big batches, baking, roasting a whole chicken</td><td>Slower preheat; more to clean</td></tr>
          <tr><td>Toaster-oven air fryer combo</td><td>Up to 1 cu ft</td><td>Replacing the toaster oven and the fryer</td><td>Bulky; air frying is slower than a basket</td></tr>
          <tr><td>Air fryer lid (multi-cooker)</td><td>6–8 qt pot</td><td>Pressure-cook then crisp in one pot</td><td>Slower to heat; fewer air fry options</td></tr>
          <tr><td>Paddle / stirring</td><td>2–4 qt</td><td>Fries and wings with no shaking</td><td>Paddle can break breaded food</td></tr>
          <tr><td>Mini / small</td><td>2–3 qt</td><td>One person, snacks, small kitchens</td><td>Too small for family meals</td></tr>
          <tr><td>Large / XL basket</td><td>6–8 qt single</td><td>Family of 4 in one batch</td><td>Heavy and wide on the worktop</td></tr>
        </tbody>
      </table>

      <h3 className="article-h3">Single basket (drawer) — the classic air fryer</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/single-basket.webp"
        alt="Single basket air fryer — the classic drawer air fryer with fries inside"
        title="Single Basket Air Fryer — the Classic Drawer Air Fryer"
      />
      <p>
        This is the air fryer most people picture: a tall pod-shaped unit with a pull-out drawer
        and a basket inside. The food sits on a raised crisper plate, so hot air flows underneath
        as well as over the top. It heats up in 2 to 3 minutes, it is the fastest to clean — one
        basket, one drawer — and it takes the least worktop space. It is the best type for one to
        three people and for weeknight cooking. The trade-off is capacity: one basket, one food at
        a time, and you have to pull the drawer out to shake or check the food, because there is no
        window on most models. Our top-ranked single baskets are the Cosori TurboBlaze 6-Qt and
        the Ninja AF141 — see the{' '}
        <Link href="/best-air-fryers-usa">best air fryers USA</Link> and{' '}
        <Link href="/best-air-fryers-uk">best air fryers UK</Link> guides.
      </p>

      <h3 className="article-h3">Dual basket (side by side) — two foods at once</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/dual-basket.webp"
        alt="Dual basket air fryer — two drawers side by side, chicken in one and vegetables in the other"
        title="Dual Basket Air Fryer — Two Foods at Once"
      />
      <p>
        Two baskets next to each other, each with its own temperature and timer. Cook chicken in
        one and chips in the other, and the Sync or Smart Finish setting makes them finish at the
        same time. This is the biggest change in air frying in the last five years, and it is the
        right type for families who cook a main and a side most nights. Two things to know: the
        unit is wide — the Ninja DualZone DZ901 is about 17 inches across — and each basket is
        narrower than a single basket of the same total size. Serious Eats found each dual basket
        only about 6 to 6.5 inches wide against about 10 inches for its top single basket, and 1
        lb of fries undercooked in a dual basket after 20 minutes. Use it when both baskets will
        actually be full; if the second drawer would sit empty most nights, a single basket is
        cheaper and crisps better.
      </p>

      <h3 className="article-h3">Stacked dual basket — two drawers, one on top of the other</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/stacked-dual.webp"
        alt="Stacked dual basket air fryer — two drawers one on top of the other"
        title="Stacked Dual Basket Air Fryer — Two Drawers, One on Top of the Other"
      />
      <p>
        The same idea as a dual basket, but the drawers are stacked vertically instead of side by
        side. You get two cooking zones in a footprint only about 28 cm wide — the Ninja Double
        Stack XL SL400UK is the best-known example — so it suits narrow kitchens. The price is
        height: it is about 38 cm tall and 47 cm deep, so measure under your wall cabinets before
        you buy. Cooking is the same as a dual basket: two temperatures, two timers, one finish
        time. The top drawer cooks slightly differently from the bottom one, so swap the drawers’
        food halfway if one side is browning faster.
      </p>

      <h3 className="article-h3">Oven-style — racks, trays and a glass door</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/oven-style.webp"
        alt="Oven-style air fryer — glass door with wire racks and food cooking inside"
        title="Oven-Style Air Fryer — Racks, Trays and a Glass Door"
      />
      <p>
        These look like a small oven: a box with a front glass door, wire racks and trays inside,
        and sometimes French doors. They hold far more food — 10 to 30 quarts — and you can see
        the food cooking without opening anything. They are the best type for big batches, baking,
        roasting a whole chicken, and dehydrating on several trays at once. They preheat more
        slowly (5 to 10 minutes), they take more worktop space, and there is more to clean: racks,
        trays, a drip tray and the door. Food on trays does not shake — you flip it by hand and
        swap the trays top to bottom halfway, because the top rack always browns first.
      </p>

      <h3 className="article-h3">Toaster-oven air fryer combo — one box, many jobs</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/toaster-oven-combo.webp"
        alt="Toaster-oven air fryer combo — stainless steel combo with toast and fries"
        title="Toaster-Oven Air Fryer Combo — One Box, Many Jobs"
      />
      <p>
        A toaster oven with a strong air fry fan added. The Breville Smart Oven Air Fryer Pro is
        the best-known example: 13 functions, a 1 cubic foot interior, room for a 14-lb turkey,
        and it toasts, bakes, roasts and air fries. Buy this type if you want one appliance to
        replace the toaster oven and the air fryer. Do not buy it expecting basket-fryer speed:
        the big chamber takes longer to heat and the air frying is gentler than a small basket.
        Use the air fry basket or tray that comes with it, keep food in a single layer on the
        tray, and expect to flip more often.
      </p>

      <h3 className="article-h3">Air fryer lid — for a multi-cooker you already own</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/air-fryer-lid.webp"
        alt="Air fryer lid — the lid accessory sitting on top of a multi-cooker pot"
        title="Air Fryer Lid — for a Multi-Cooker You Already Own"
      />
      <p>
        A lid with a heating element and fan built in — the Instant Pot air fryer lid is the
        classic — that sits on top of a pressure cooker pot and turns it into an air fryer.
        Pressure-cook a stew, swap the lid, and crisp the top in the same pot. It is the cheapest
        way into air frying if you already own the pot, and it saves buying a second appliance.
        It is slower to heat than a dedicated basket, the cooking area is the round pot (not a
        wide basket), and there are fewer air fry settings. Use it the same way as a basket: single
        layer, shake or flip halfway, and do not fill the pot more than half full.
      </p>

      <h3 className="article-h3">Paddle / stirring — it shakes the food for you</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/paddle-stirring.webp"
        alt="Paddle stirring air fryer — rotating paddle turning chips inside the bowl"
        title="Paddle / Stirring Air Fryer — It Shakes the Food for You"
      />
      <p>
        A small number of models — mostly from Tefal and a few smaller brands — have a rotating
        paddle inside that gently turns the food as it cooks. You get even browning on fries,
        wings and roast vegetables without shaking the basket yourself. The paddle is the catch:
        it can knock the coating off breaded food and break delicate items, so it suits sturdy,
        uncoated food best. Remove the paddle for anything breaded or fragile, and clean it after
        every use — food bakes onto it fast.
      </p>

      <h3 className="article-h3">Mini and large — size is a type too</h3>
      <ArticleImage
        src="/images/how-to-use-an-air-fryer/mini-and-large.webp"
        alt="Mini and large air fryers side by side — the size difference between a mini and an XL air fryer"
        title="Mini and Large Air Fryers — Size Is a Type Too"
      />
      <p>
        Mini air fryers (2 to 3 qt, like the Dash Tasti-Crisp 2.6-Qt) are made for one person,
        snacks and small kitchens. They heat in about 2 minutes and store easily, but a family
        meal means batches. Large and XL single baskets (6 to 8 qt) cook a family of four in one
        batch and fit a whole small chicken, but they are heavy and wide. The size guide in our{' '}
        <Link href="/buying-guide">buying guide</Link> covers this in full: 1 person 2–4 L, 2
        people 4–6 L, a family of 4 a 6 L single or a 7.6–9.5 L dual, and 5 or more people a 9 L
        dual or bigger. If you are between sizes, go bigger — cooking in batches is the number
        one regret in owner reviews.
      </p>

      <h2 className="article-h2" id="setup">
        Before first use — setup step by step
      </h2>
      <p>
        Do these seven steps once, before any food goes in. They take about 20 minutes and they
        are the difference between a fryer that smells of plastic for a week and one that works
        properly from day one.
      </p>
      <ol>
        <li>
          <strong>Unbox and check the parts.</strong> Take the unit out of the box and check what
          is inside: the main unit, the basket or drawer, the crisper plate or tray, the manual
          and any accessories. Remove all packaging — including cardboard inserts, foam packing
          and plastic wrap <em>inside</em> the basket and the cooking chamber. Peel off stickers
          on the basket and drawer, but leave any label that says it is permanent, such as the
          certification label on the bottom.
        </li>
        <li>
          <strong>Wash the removable parts.</strong> Wash the basket, drawer, crisper plate and
          any accessories in warm soapy water with a soft sponge, then rinse and dry them fully.
          They ship with machine oil and packing dust on them, and you do not want that on your
          food. Never put the main unit in water — wipe it with a damp cloth only.
        </li>
        <li>
          <strong>Pick the right spot.</strong> Put the fryer on a flat, heat-safe worktop with
          at least 13–15 cm (5–6 inches) of clear space behind and above it, and the same on the
          sides. The exhaust vent blows hot air out of the back, so do not push it against the
          wall and do not use it directly under low cabinets. Give the drawer or door room to
          open fully, and keep the cord away from the hot sides. Plug it into its own socket —
          these machines draw 1,400 to 2,470W — and never use a loose extension lead.
        </li>
        <li>
          <strong>Read the manual — the short version.</strong> At least read the safety pages
          and the cleaning page. The manual is the only place that tells you your model’s maximum
          temperature, which parts are dishwasher-safe, and whether foil or parchment is allowed.
          Ninja, Cosori and Instant manuals disagree on liners, and the manual is what your
          warranty follows.
        </li>
        <li>
          <strong>Do the burn-off run.</strong> Put the empty basket back in, set the fryer to
          200°C (400°F) and run it empty for 10 minutes, with a window open or the extractor fan
          on. New units give off a plastic smell as the protective coating on the heating element
          cures — that is normal, and it is the same break-in smell a new oven or toaster makes.
          One or two empty runs and it is gone. If the smell is still strong after the first few
          uses, wash the parts again and run another empty cycle.
        </li>
        <li>
          <strong>Learn the four controls that matter.</strong> Every brand draws its own icons,
          but underneath there are only four things that matter: temperature, time, the preset
          buttons, and preheat. Temperature is usually 75–200°C (170–400°F). The presets — fries,
          chicken, fish, shrimp — are just saved time and temperature pairs the maker guessed at;
          they are a starting point, not a rule. The preheat button runs the fryer empty at your
          set temperature until it beeps.
        </li>
        <li>
          <strong>Do a test cook.</strong> Cook something cheap and forgiving first — frozen
          fries are the classic test. If they come out crisp and even, your fryer is ready. If
          they are pale on one side, your model runs cool or needs a shake halfway. See the first
          recipes at the end of this guide.
        </li>
      </ol>
      <div className="callout" aria-label="Preheating">
        <h3 className="article-h4" style={{ marginTop: 0 }}>
          Preheating — when it matters and when it does not
        </h3>
        <p>
          Preheating means running the fryer empty at your cooking temperature for 3 to 5 minutes
          before the food goes in. Food then hits hot air and a hot basket straight away, so it
          browns and crisps faster and the times in recipes are accurate. Preheat for foods that
          need a fast, crisp crust: fries, breaded fish and chicken, frozen snacks, burgers and
          vegetables. Small baskets need 2 to 3 minutes, 4 to 6 qt baskets 3 to 5 minutes, dual
          and oven-style 5 to 10 minutes. You can skip it for slow, low-temperature cooking —
          whole chickens, cakes, reheating — where a cold start is gentler. Never preheat with
          foil, parchment or a liner in the empty basket: with no food holding it down, the fan
          will blow it into the heating element.
        </p>
      </div>

      <h2 className="article-h2" id="first-cook">
        Your first cook — step by step
      </h2>
      <p>
        Every cook after the first one follows the same six steps. Learn them once and you can
        cook almost anything.
      </p>
      <ol>
        <li>
          <strong>Preheat.</strong> Set the temperature for your food and run the fryer empty
          for 3 to 5 minutes. If your model has a Preheat button, use it.
        </li>
        <li>
          <strong>Prep the food.</strong> Pat fresh food dry with kitchen paper — surface water
          is the number one reason air fryer food turns out soft. Cut pieces to the same size so
          they finish together. Toss with 1 to 2 teaspoons of oil and seasoning in a bowl.
          Frozen food goes in as it is, with no oil and no defrosting.
        </li>
        <li>
          <strong>Load a single layer.</strong> Spread the food out with small gaps between
          pieces so the air can reach every surface. If you cannot see the basket floor through
          the food, you have too much in — cook in two batches instead. A second batch only takes
          10 to 15 minutes and comes out far better than one crowded load.
        </li>
        <li>
          <strong>Set the temperature and time.</strong> Most food cooks at 175–200°C
          (350–400°F). Use the chart below as your starting point, and set a timer a few minutes
          shorter than you think — you can always add time, but you cannot un-burn food.
        </li>
        <li>
          <strong>Shake or flip halfway.</strong> Shake small food — fries, vegetables, wings —
          every 5 minutes or at the halfway mark. Flip larger food — chicken breasts, burgers,
          fish fillets — once, halfway through. The side touching the basket gets almost no
          airflow, so this step is what makes the bottom crisp too.
        </li>
        <li>
          <strong>Check it is done, then rest it.</strong> Check meat with a thermometer:
          chicken 74°C (165°F), pork and steak 63°C (145°F), fish 63°C (145°F). Let meat rest
          for 2 to 3 minutes before cutting — it finishes cooking and stays juicy. Serve straight
          from the basket while it is crisp.
        </li>
      </ol>

      <h2 className="article-h2" id="cooking-chart">
        How to cook almost anything — temperatures and times
      </h2>
      <p>
        This chart is guidance for a preheated basket air fryer with food in a single layer,
        drawn from the cooking-time charts published by YumTonight, A Grateful Kitchen and The
        Complete Air Fryer Cookbook. Times vary by model, by how thick the food is, and by how
        full the basket is — always check a few minutes early the first time, and always check
        meat with a thermometer. If your food is not crisp enough, add 2 to 3 minutes. If the
        outside is burning before the inside is done, drop the temperature by 15°C (25°F) and
        cook longer.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Food</th>
            <th>Temperature</th>
            <th>Time</th>
            <th>Tip</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Frozen fries</td><td>200°C / 400°F</td><td>15–20 min</td><td>Shake every 5 min; no oil needed</td></tr>
          <tr><td>Fresh potato wedges</td><td>200°C / 400°F</td><td>18–22 min</td><td>Soak 20 min, dry well, 1 tsp oil</td></tr>
          <tr><td>Roast baby potatoes (halved)</td><td>200°C / 400°F</td><td>15–20 min</td><td>Shake every 5 min</td></tr>
          <tr><td>Whole baked potato</td><td>200°C / 400°F</td><td>35–45 min</td><td>Prick with a fork; depends on size</td></tr>
          <tr><td>Sweet potato fries (fresh)</td><td>190°C / 380°F</td><td>12–15 min</td><td>Single layer, shake halfway</td></tr>
          <tr><td>Chicken breast (boneless, 6 oz)</td><td>190°C / 375°F</td><td>12–15 min</td><td>Cook to 74°C / 165°F; flip halfway</td></tr>
          <tr><td>Chicken thighs (boneless)</td><td>190°C / 380°F</td><td>18–22 min</td><td>74°C / 165°F inside</td></tr>
          <tr><td>Chicken thighs / drumsticks (bone-in)</td><td>190°C / 380°F</td><td>22–28 min</td><td>Skin side down first, then flip</td></tr>
          <tr><td>Chicken wings (fresh)</td><td>200°C / 400°F</td><td>20–24 min</td><td>Pat very dry; shake every 5 min</td></tr>
          <tr><td>Chicken tenders (fresh)</td><td>200°C / 400°F</td><td>10–12 min</td><td>Flip halfway</td></tr>
          <tr><td>Whole chicken (about 4 lb)</td><td>180°C / 360°F</td><td>55–65 min</td><td>Breast side down first; 74°C in thigh</td></tr>
          <tr><td>Burgers (¼ lb patties)</td><td>190°C / 370°F</td><td>8–12 min</td><td>Beef to 71°C / 160°F</td></tr>
          <tr><td>Steak (1 inch thick)</td><td>200°C / 400°F</td><td>10–14 min</td><td>63°C / 145°F + 3 min rest (medium)</td></tr>
          <tr><td>Pork chops (1 inch)</td><td>190°C / 380°F</td><td>12–15 min</td><td>63°C / 145°F inside</td></tr>
          <tr><td>Sausages (fresh)</td><td>180°C / 360°F</td><td>10–15 min</td><td>Shake halfway; no oil needed</td></tr>
          <tr><td>Salmon fillet (6 oz)</td><td>200°C / 390°F</td><td>10–12 min</td><td>Flakes easily when done</td></tr>
          <tr><td>White fish fillets</td><td>200°C / 390°F</td><td>8–12 min</td><td>Light brush of oil; 63°C / 145°F</td></tr>
          <tr><td>Shrimp (large, peeled)</td><td>200°C / 400°F</td><td>5–7 min</td><td>Opaque and pink when done</td></tr>
          <tr><td>Broccoli florets</td><td>190°C / 375°F</td><td>8–10 min</td><td>Toss with a little oil; shake halfway</td></tr>
          <tr><td>Brussels sprouts (halved)</td><td>190°C / 375°F</td><td>12–18 min</td><td>Cut side down for best browning</td></tr>
          <tr><td>Carrots (sliced ½ inch)</td><td>195°C / 380°F</td><td>12–15 min</td><td>Slice evenly</td></tr>
          <tr><td>Cauliflower florets</td><td>200°C / 400°F</td><td>10–12 min</td><td>Shake halfway</td></tr>
          <tr><td>Green beans</td><td>190°C / 375°F</td><td>8–10 min</td><td>Shake halfway</td></tr>
          <tr><td>Asparagus</td><td>200°C / 400°F</td><td>6–8 min</td><td>Thin spears cook fastest</td></tr>
          <tr><td>Zucchini (sliced)</td><td>200°C / 400°F</td><td>7–12 min</td><td>Pat dry before cooking</td></tr>
          <tr><td>Mushrooms (halved)</td><td>195°C / 380°F</td><td>8–10 min</td><td>Season after cooking to stay crisp</td></tr>
          <tr><td>Corn on the cob</td><td>200°C / 400°F</td><td>10–12 min</td><td>Brush with butter; turn halfway</td></tr>
          <tr><td>Frozen chicken nuggets</td><td>200°C / 400°F</td><td>8–12 min</td><td>No thawing; cook to 74°C / 165°F</td></tr>
          <tr><td>Frozen mozzarella sticks</td><td>195°C / 390°F</td><td>6–9 min</td><td>Pull when golden, before cheese leaks</td></tr>
          <tr><td>Frozen spring rolls</td><td>195°C / 380°F</td><td>10–12 min</td><td>Turn once; light oil spray helps</td></tr>
          <tr><td>Frozen fish fingers</td><td>200°C / 400°F</td><td>8–12 min</td><td>Flip halfway</td></tr>
          <tr><td>Frozen dumplings</td><td>190°C / 380°F</td><td>8–10 min</td><td>Spritz with oil; shake halfway</td></tr>
          <tr><td>Hash brown patties (frozen)</td><td>200°C / 400°F</td><td>10–12 min</td><td>Flip halfway; no oil needed</td></tr>
        </tbody>
      </table>
      <p>
        Two rules sit behind the whole chart. <strong>First, size matters more than the clock:</strong>{' '}
        cut everything to the same size and thickness, or the small pieces burn while the big ones
        are raw inside. <strong>Second, trust the thermometer, not the timer:</strong> chicken
        74°C (165°F), beef, pork and fish 63°C (145°F). Browning alone is not a reliable sign that
        food is cooked through.
      </p>

      <h2 className="article-h2" id="functions">
        Functions explained — what each button does
      </h2>
      <p>
        Most air fryers share the same set of functions under different names. You only need Air
        Fry and the temperature and time controls for most cooking — the rest are shortcuts.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Function</th>
            <th>What it does</th>
            <th>Use it for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Air Fry</td><td>Full fan, high heat (usually 175–200°C)</td><td>Chips, wings, breaded food, frozen snacks — the default</td></tr>
          <tr><td>Roast</td><td>Hot air, slightly gentler fan</td><td>Whole chicken, roast vegetables, joints of meat</td></tr>
          <tr><td>Bake</td><td>Lower heat (150–165°C), even cooking</td><td>Cakes, muffins, brownies, bread in a small pan</td></tr>
          <tr><td>Reheat</td><td>Medium heat (160–175°C), short time</td><td>Pizza, fries, fried chicken — crisps without drying out</td></tr>
          <tr><td>Dehydrate</td><td>Very low heat (50–70°C) for hours</td><td>Fruit slices, herbs, beef jerky, dried tomatoes</td></tr>
          <tr><td>Grill / Broil</td><td>Top element on full, little fan</td><td>Browning the top of a dish, melting cheese on toast</td></tr>
          <tr><td>Proof</td><td>Warm, still air (about 30–40°C)</td><td>Rising bread dough</td></tr>
          <tr><td>Keep Warm</td><td>Low heat (about 70°C)</td><td>Holding the first batch while the second cooks</td></tr>
          <tr><td>Max Crisp</td><td>Highest heat (up to 230–240°C)</td><td>Frozen fries and wings at the end for extra crunch</td></tr>
          <tr><td>Preheat</td><td>Runs empty at your set temperature</td><td>3–5 minutes before food goes in</td></tr>
          <tr><td>Sync / Smart Finish</td><td>Two baskets finish at the same time</td><td>Main and side in a dual basket</td></tr>
        </tbody>
      </table>
      <p>
        A note on dehydrate: it works, but it is slow — fruit takes 6 to 8 hours and jerky 4 to
        6 hours — and it ties up the machine all day. It is a bonus, not a reason to buy a
        fryer. And a note on bake: the basket is small and round, so use a small cake pan or
        silicone mould that fits with at least 1 cm of space around it, and drop the temperature
        about 15°C below the oven recipe — the small chamber browns the top fast, so cover the
        pan loosely with foil if the top is browning too quickly.
      </p>

      <h2 className="article-h2" id="oil">
        Oil — how much, which oil, and what never to use
      </h2>
      <p>
        Oil in an air fryer is a surface treatment, not a bath. A thin film on the food helps it
        brown, crisp and release from the basket. You need far less than frying: about{' '}
        <strong>1 to 2 teaspoons (5 to 10 ml) per batch</strong> for most vegetables and lean
        meat. Fatty food — wings, sausages, bacon, frozen breaded food — needs no oil at all,
        because it makes its own. Too much oil is worse than none: it pools in the basket, drips
        onto the element and smokes, and makes food greasy instead of crisp.
      </p>
      <p>
        Put the oil <strong>on the food, not in the basket</strong>. Toss the food with oil in a
        bowl before it goes in, or use a brush or a refillable pump mister. Never pour oil into
        the bottom of the basket — it serves no purpose there and it will smoke.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Oil</th>
            <th>Smoke point (approx.)</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Avocado oil (refined)</td><td>~250°C / 480°F</td><td>High-heat roasting, the safest default</td></tr>
          <tr><td>Light / refined olive oil</td><td>~200–240°C / 400–470°F</td><td>Roasting, vegetables, everyday cooking</td></tr>
          <tr><td>Canola / rapeseed oil</td><td>~200–230°C / 400–450°F</td><td>All-purpose, best value</td></tr>
          <tr><td>Grapeseed oil</td><td>~215°C / 420°F</td><td>Neutral flavour, high heat</td></tr>
          <tr><td>Peanut oil</td><td>~230°C / 450°F</td><td>Fries and wings (avoid with peanut allergy)</td></tr>
          <tr><td>Extra virgin olive oil</td><td>~160–190°C / 320–375°F</td><td>Low-temperature cooking and finishing only</td></tr>
        </tbody>
      </table>
      <p>
        The smoke point is the temperature where an oil starts to smoke and break down. Above it,
        oil tastes bitter and burnt. Refined oils handle heat better than unrefined ones — refined
        avocado oil holds to about 480°F while unrefined avocado oil smokes around 375°F, so read
        the label. Extra virgin olive oil is fine for flavour and for cooking below about 175°C,
        but it can smoke and taste bitter at 200°C, so save the good bottle for drizzling after
        cooking.
      </p>
      <div className="mistakes-box" aria-label="Never use aerosol spray">
        <h3 className="article-h4" style={{ marginTop: 0 }}>
          Never use aerosol cooking spray
        </h3>
        <p>
          This is the number one way people ruin an air fryer basket. Aerosol sprays like PAM
          contain propellants and additives such as lecithin that build up into a sticky, gummy
          varnish on non-stick coatings when heated again and again. Food sticks <em>more</em>{' '}
          over time, the coating degrades, and it is almost impossible to clean off. Ninja,
          Cosori and Instant all warn against it, and it can void the warranty. Use a refillable
          pump mister filled with your own oil, a silicone brush, or toss the food in a bowl
          instead. Propellant-free oil sprays in a pump bottle are fine.
        </p>
      </div>

      <h2 className="article-h2" id="frozen">
        Frozen food, leftovers and reheating
      </h2>
      <h3 className="article-h3">Cooking from frozen</h3>
      <p>
        Frozen food is one of the best things about an air fryer — it goes straight in from
        frozen, with no defrosting and usually no oil. Breaded frozen food already has fat in its
        coating, which crisps up in the hot air. The one rule is thickness: the outside can finish
        before the middle thaws, so give frozen food a lower temperature and a longer time than
        the packet says for an oven, and check the middle with a thermometer. Frozen breaded
        chicken and fish are often raw or only partly cooked inside even when the coating looks
        done — cook chicken to 74°C (165°F) and fish to 63°C (145°F). Frozen breaded chicken
        products have repeatedly been linked to salmonella outbreaks, so handle them like raw
        meat: wash your hands and any surfaces after touching them.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Frozen food</th>
            <th>Temperature</th>
            <th>Time</th>
            <th>Tip</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>French fries</td><td>200°C / 400°F</td><td>15–18 min</td><td>Shake at least twice</td></tr>
          <tr><td>Tater tots</td><td>200°C / 400°F</td><td>12–15 min</td><td>Shake halfway; single layer crisps best</td></tr>
          <tr><td>Chicken nuggets</td><td>200°C / 400°F</td><td>8–10 min</td><td>Flip halfway; 74°C / 165°F inside</td></tr>
          <tr><td>Mozzarella sticks</td><td>180°C / 360°F</td><td>6–8 min</td><td>Keep the temperature moderate</td></tr>
          <tr><td>Spring / egg rolls</td><td>200°C / 390°F</td><td>10–12 min</td><td>Flip halfway; light oil spray helps</td></tr>
          <tr><td>Fish fillets / fish sticks</td><td>200°C / 400°F</td><td>12–15 / 8–10 min</td><td>Flip halfway; 63°C / 145°F</td></tr>
          <tr><td>Onion rings</td><td>200°C / 400°F</td><td>8–10 min</td><td>Single layer; flip halfway</td></tr>
          <tr><td>Dumplings / potstickers</td><td>190°C / 380°F</td><td>8–10 min</td><td>Spritz with oil; shake halfway</td></tr>
          <tr><td>Pizza rolls</td><td>190°C / 380°F</td><td>6–8 min</td><td>Cool 2 min — the filling is molten</td></tr>
          <tr><td>Breaded shrimp</td><td>200°C / 400°F</td><td>8–10 min</td><td>Flip halfway; 63°C / 145°F</td></tr>
          <tr><td>Hash brown patties</td><td>200°C / 400°F</td><td>10–12 min</td><td>Flip halfway; no oil needed</td></tr>
          <tr><td>Frozen vegetables</td><td>200°C / 400°F</td><td>10–15 min</td><td>Shake often; peas stay soft</td></tr>
        </tbody>
      </table>
      <h3 className="article-h3">Reheating leftovers — better than the microwave</h3>
      <p>
        The microwave makes leftovers hot. The air fryer makes them good again. A microwave heats
        the water inside food, which turns to steam and soaks every surface on the way out —
        sogginess is not a side effect, it is how a microwave works. An air fryer does the
        opposite: it dries and re-crisps the surface while gentle heat works inward. Pizza gets a
        crisp bottom, fries snap again, and fried chicken gets its crust back. The default rule is
        simple: <strong>reheat almost everything at 175°C (350°F) for 3 to 6 minutes in a single
        layer, flipping once.</strong> Go up to 190°C (375°F) for fries and potato food that needs
        extra crisp, and down to 160°C (325°F) for thick or saucy food so the middle warms before
        the outside overdoes. Thick leftovers should reach 74°C (165°F) inside.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Leftover</th>
            <th>Temperature</th>
            <th>Time</th>
            <th>Tip</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Pizza slices</td><td>175°C / 350°F</td><td>3–5 min</td><td>Direct on the basket; add 1 min for thick crust</td></tr>
          <tr><td>French fries</td><td>190°C / 375°F</td><td>3–5 min</td><td>Shake once</td></tr>
          <tr><td>Fried chicken</td><td>175°C / 350°F</td><td>6–9 min</td><td>Flip once; 74°C / 165°F in thickest piece</td></tr>
          <tr><td>Chicken wings</td><td>180°C / 360°F</td><td>5–7 min</td><td>Sauced wings go at 160°C so glaze does not scorch</td></tr>
          <tr><td>Burgers</td><td>175°C / 350°F</td><td>3–4 min</td><td>Patty alone; bun cut side up for last minute</td></tr>
          <tr><td>Steak slices</td><td>160°C / 325°F</td><td>3–4 min</td><td>Slice first; low and short protects doneness</td></tr>
          <tr><td>Roasted vegetables</td><td>175°C / 350°F</td><td>3–4 min</td><td>Toss once; a splash of oil if they look dry</td></tr>
          <tr><td>Fish fillets</td><td>160°C / 325°F</td><td>4–6 min</td><td>Lower heat stops fish drying out</td></tr>
          <tr><td>Bread, rolls, croissants</td><td>150°C / 300°F</td><td>2–3 min</td><td>Watch closely — they burn fast</td></tr>
          <tr><td>Rice, pasta, casseroles</td><td>160°C / 320°F</td><td>5–7 min</td><td>Cover with foil first 3 min to trap steam</td></tr>
        </tbody>
      </table>
      <p>
        Do not reheat soups, stews or anything mostly liquid in an air fryer — they belong in the
        microwave or on the hob. And do not microwave food first and then air fry it: microwaving
        dries out the middle permanently before the air fryer can crisp the outside.
      </p>

      <h2 className="article-h2" id="foods-to-avoid">
        Foods to avoid in an air fryer
      </h2>
      <p>
        The real no-go list is short — about six things — and most of them are about taste, not
        danger. Only two are a genuine safety stop.
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Food</th>
            <th>Why it fails</th>
            <th>Do this instead</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Wet batter (tempura, beer-battered fish)</td><td>Hot air cannot set wet batter the way hot oil does — it drips off and pools</td><td>Use a dry crumb: flour, egg, then breadcrumbs or panko</td></tr>
          <tr><td>Loose cheese</td><td>Melts into a puddle, drips through the basket, burns on the element</td><td>Cook cheese breaded, wrapped, or on top of other food</td></tr>
          <tr><td>Loose leafy greens (spinach, loose kale)</td><td>The fan blows light leaves into the element, where they burn</td><td>Use heavier greens coated in a little oil, or cook them in a dish</td></tr>
          <tr><td>Popcorn kernels</td><td>Most fryers do not get hot enough to pop them; kernels fly into the element</td><td>Use the hob, microwave or a popcorn maker</td></tr>
          <tr><td>Raw rice, pasta, grains</td><td>They need liquid to cook, which an air fryer cannot hold</td><td>Cook on the hob first, then crisp in the fryer if you like</td></tr>
          <tr><td>Pure liquids, soups, runny sauces</td><td>Drip through the basket, smoke and make a mess</td><td>Microwave or hob; the fryer is for solid food</td></tr>
        </tbody>
      </table>
      <p>
        A few more that work badly even though they are not dangerous: whole roasts that do not
        fit in a single layer (they cook unevenly and block the air), very greasy food cooked
        without cleaning the drawer first (it smokes), light flaky pastry like filo or puff pastry
        (the fan blows it around and deforms it — weigh it down or use the oven), and sugary
        sauces like barbecue or teriyaki brushed on at the start (they burn before the food is
        done — brush them on in the last 2 minutes instead).
      </p>

      <h2 className="article-h2" id="foil-parchment">
        Foil, parchment and liners — the rules
      </h2>
      <p>
        Liners save cleaning, but they fight the one thing an air fryer needs: airflow. The basket
        is perforated on purpose, and anything you lay under the food blocks the air from below.
        Consumer Reports’ air fryer tester, Larry Ciufo, has warned that a sheet of parchment can
        obstruct nearly all of an air fryer’s airflow, and he would not recommend it as routine
        practice. The basket that came with your fryer is the correct cooking surface — use it
        bare most of the time.
      </p>
      <p>
        The makers disagree with each other, and that matters more than any blog. KitchenAid’s
        guidance is a flat no on both foil and parchment in a countertop air fryer. Instant’s
        Vortex Plus manual tells owners not to cover the cooking tray with foil because it will
        cause the unit to overheat, and lists paper among the combustible materials that should
        not go in the chamber. Other brands permit both, weighed down and kept away from the
        element. <strong>Your own manual outranks every article on this subject, including this
        one.</strong> If it says no, the answer for your machine is no.
      </p>
      <p>
        If your manual does allow liners, follow these rules — nobody disagrees about them:
      </p>
      <ol>
        <li><strong>Never preheat with an empty liner.</strong> A loose sheet with no food on it will be picked up by the fan within seconds and pressed against the heating element. This is the single most common way an air fryer fire starts.</li>
        <li><strong>Cut it small.</strong> Smaller than the basket floor, so air can still pass around the edges. Never cover the whole base or the air holes.</li>
        <li><strong>Weigh it down with food.</strong> Put the liner in only when the food goes in, and put enough food on it to hold it flat.</li>
        <li><strong>Keep it away from the element.</strong> Nothing — foil, parchment or food — should touch or sit close to the heating element at the top.</li>
        <li><strong>Use perforated parchment</strong> or poke holes in a plain sheet, so air and fat can pass through. Keep parchment below the temperature on its box, usually about 220°C (425°F).</li>
        <li><strong>Never use wax paper.</strong> It looks like parchment but it is coated in wax that melts, smokes and can catch fire. They are not interchangeable.</li>
        <li><strong>For acidic food</strong> like tomato sauce or citrus marinades, parchment is a better choice than foil, which can react with acid.</li>
      </ol>
      <p>
        Foil is most useful for wrapping food that should steam or stay moist — a foil packet of
        vegetables with butter — or for loosely shielding something that is browning too fast,
        folded securely so it cannot lift. Silicone liners are a good reusable option for long
        cooks over 25 minutes: they do not fly around, they catch drips, and they are safe up to
        the temperature printed on them.
      </p>

      <h2 className="article-h2" id="accessories">
        Accessories worth having
      </h2>
      <p>
        You do not need many accessories. The fryer, a thermometer and a pair of silicone tongs
        cover almost everything. These are the ones that actually earn their space:
      </p>
      <ul>
        <li><strong>A meat thermometer.</strong> The single most useful accessory. It is the only reliable way to know chicken is 74°C (165°F) inside. A cheap instant-read one is fine.</li>
        <li><strong>Silicone or wooden tongs.</strong> Metal tongs scratch the non-stick coating every time you reach in. Silicone or wood will not.</li>
        <li><strong>A refillable oil mister.</strong> A glass or stainless pump mister filled with your own oil gives a thin, even film with no aerosol propellants.</li>
        <li><strong>A small rack or trivet.</strong> Raises food a second level for two-layer cooking, or lifts a cake pan off the basket floor so air flows underneath.</li>
        <li><strong>A small oven-safe pan or silicone mould.</strong> For cakes, brownies, frittatas and anything with sauce. It must be oven-safe at your temperature and fit with at least 1 cm of space around it. Metal pans are fine; plastic never is.</li>
        <li><strong>Skewers.</strong> Metal or soaked wooden skewers for kebabs — they cook fast and evenly in the hot air.</li>
        <li><strong>Perforated parchment liners or a reusable silicone liner.</strong> For sticky food like glazed salmon or cheesy dishes, and for long cooks where parchment would scorch.</li>
      </ul>
      <p>
        Skip the giant accessory kits with 20 pieces. Most of the pieces never get used, and
        anything that does not fit your exact basket is useless. Measure your basket first, then
        buy one piece at a time for a job you actually cook.
      </p>

      <h2 className="article-h2" id="cleaning">
        Cleaning and care — step by step
      </h2>
      <p>
        Cleaning is the boring part, and it is also the part that decides whether your fryer lasts
        two years or five. Grease left in the basket burns onto the element, makes smoke, and
        gives the next meal a stale taste. Which? says: quick clean after every use, deep clean
        at least once a month or every 5 to 7 uses.
      </p>
      <h3 className="article-h3">After every use — 3 minutes</h3>
      <ol>
        <li><strong>Unplug and cool.</strong> Let the fryer cool for at least 15 to 30 minutes before you touch it. Never plunge a hot basket into cold water — coated baskets can warp.</li>
        <li><strong>Tip out grease and crumbs.</strong> Tip them into the bin, not the sink — grease clogs drains and dishwashers over time. Wipe pooled oil out of the drawer with kitchen paper first.</li>
        <li><strong>Wash the basket and accessories.</strong> Warm water, a drop of washing-up liquid and a soft sponge. If food is stuck, soak for 10 to 15 minutes instead of scraping.</li>
        <li><strong>Wipe the inside.</strong> A damp cloth around the walls and, once it is fully cool, around the heating element. Then wipe dry.</li>
        <li><strong>Wipe the outside.</strong> A damp cloth over the body and controls. For the display, use a damp microfibre cloth only — no spray cleaner.</li>
        <li><strong>Dry everything completely</strong> before you put it back together. Moisture trapped in the basket can steam on the next cook and cause a brief burning smell.</li>
      </ol>
      <h3 className="article-h3">Deep clean — once a month</h3>
      <ol>
        <li>Do the quick clean first, then soak the basket and crisper plate in hot soapy water for 15 to 30 minutes to soften baked-on grease.</li>
        <li>Clean the heating element: with the unit unplugged and cold, wipe it with a damp cloth and use a soft brush — an old toothbrush works — for stuck-on grease. Never use a metal tool or scourer on it.</li>
        <li>Clean the interior walls and the fan area with a damp cloth and a soft brush. Check the vents for crumbs.</li>
        <li>For stubborn stains, make a paste of baking soda and water, spread it on the stain, leave it 15 minutes, then wipe off. Do not use oven cleaner or harsh sprays — they damage coatings and leave chemicals inside.</li>
        <li>Dry every part fully, reassemble, and run the fryer empty for 2 minutes to dry the element before the next cook.</li>
      </ol>
      <h3 className="article-h3">Dishwasher — yes, but hand washing is kinder</h3>
      <p>
        Many baskets and crisper plates are dishwasher-safe — Bosch, for example, says its basket
        and grid are — but the manual is the final word, and not every model agrees. The Tower
        T17102 oven-style fryer has no dishwasher-safe parts at all, and the Breville Smart Oven
        has parts that are not dishwasher-safe either. Even when the manual allows the dishwasher,
        hand washing is gentler: dishwasher heat and detergent gradually wear non-stick coatings
        down. Save the dishwasher for stubborn jobs, and never put the main unit, the element
        housing or the outer body in water.
      </p>
      <h3 className="article-h3">Smells that will not go away</h3>
      <p>
        Fish, garlic and strong spices leave a smell in the basket. Wash the basket, then run the
        empty fryer with a small oven-safe dish of water and lemon slices at 160°C (320°F) for 5
        minutes, then wipe it out. If the smell survives a deep clean, the cause is usually
        grease baked onto the element — clean the element as above. A smell that appears on a new
        unit is burn-off, not a fault.
      </p>
      <div className="callout" aria-label="Cleaning rules">
        <h3 className="article-h4" style={{ marginTop: 0 }}>
          Three cleaning rules that protect your fryer
        </h3>
        <p>
          Never use a metal scourer, steel wool or a sharp tool on a non-stick basket — one scratch
          starts the coating peeling. Never use abrasive cloths, alcohol-based cleaners or oven
          cleaner inside the fryer. And never put a hot basket under cold running water. Follow
          those three and the coating will last years longer.
        </p>
      </div>

      <h2 className="article-h2" id="safety">
        Safety — smoke, recalls and hot surfaces
      </h2>
      <h3 className="article-h3">Hot surfaces and steam</h3>
      <p>
        The basket, the drawer and the food inside are all hot — use oven gloves, not a tea towel,
        when you pull the drawer out. Open the drawer away from your face: a puff of steam comes
        out when you open it, and it burns. Keep the fryer where children cannot reach the drawer
        handle, and never let the cord hang over the edge of the worktop. The outside of the unit
        gets warm during cooking, and the top and back get hot — do not put anything on top of it
        and do not push it under a shelf while it is running.
      </p>
      <h3 className="article-h3">What the smoke means</h3>
      <table className="article-table">
        <thead>
          <tr>
            <th>What you see and smell</th>
            <th>What it usually is</th>
            <th>Do this</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>White or grey smoke, smells like your food</td><td>Grease burning in the drawer</td><td>Pause, let it cool, wipe the drawer out</td></tr>
          <tr><td>White wisp, smells like nothing much</td><td>Steam from wet or frozen food</td><td>Nothing — that is water, not smoke</td></tr>
          <tr><td>Faint plastic smell, new unit</td><td>Factory coating burning off</td><td>Run it empty first (see setup above)</td></tr>
          <tr><td>Blue or black smoke, burning-plastic or electrical smell</td><td>A component or wiring, not food</td><td>Stop, unplug, do not use it again</td></tr>
          <tr><td>Steady smoke from a dirty basket</td><td>Old grease from past cooks</td><td>Deep clean it, then cook</td></tr>
        </tbody>
      </table>
      <p>
        If the fryer starts smoking mid-cook: press stop, switch it off at the wall and unplug it
        if you can reach the plug safely. If the smoke is heavy or you can see flame, leave the
        drawer closed for a moment — a closed drawer limits the air getting in. Open windows, do
        not pour water on it, and never carry a burning basket across the kitchen. If a fire does
        not go out quickly, get everyone out and call the fire brigade. For fatty food, the
        easiest prevention is 1 to 2 tablespoons of water in the bottom of the drawer before you
        cook: dripping fat lands in water instead of on bare hot metal, so it cannot reach a
        temperature where it smokes. (Check your manual allows this first — most do.)
      </p>
      <h3 className="article-h3">Recalls — check your exact model number</h3>
      <p>
        Seven US air fryer recalls have been announced since 2020, checked against CPSC data to
        19 November 2026. The big ones: Cosori recalled about 2 million older models in February
        2023 — 21 model numbers sold from June 2018 to December 2022, with a wire connection that
        could overheat. <strong>The Cosori TurboBlaze is NOT on that list</strong> — the recall
        covers older models like the CP158-AF and CAF-P581 only. And Gourmia recalled about
        175,951 GTF7530 French-door ovens on 5 November 2026, because the spring-loaded doors
        could close when bumped — 57 reports, 40 burns — with a free repair kit as the remedy.
        The Gourmia GAF486 basket fryer is a different model and is not recalled. Kalorik MAXX
        French-door ovens got a CPSC warning in October 2026 telling owners to stop using them —
        a warning, not a recall, because the importer had gone bankrupt. No recall covers any
        Ninja basket air fryer, Instant Vortex, Philips, Breville, Dash or Chefman in that period.
        Whatever you own, read the model number off the label on the bottom or back and check it
        at cpsc.gov/Recalls before you buy second-hand — and register a new fryer with the maker
        so recall notices reach you.
      </p>
      <p>
        Two more safety habits: never overfill the basket — food that touches the heating element
        burns and smokes — and never block the vents. Blocking the intake or exhaust vents makes
        the fryer overheat and can trigger the safety shut-off. That is why the 5 inches of
        clearance matters.
      </p>

      <h2 className="article-h2" id="running-costs">
        What does an air fryer cost to run?
      </h2>
      <p>
        Less than an oven for the same meal, most of the time. Which? measured the electricity
        used to cook the same dishes in an air fryer and in a built-in electric oven, and at the
        Ofgem price cap of 26.32p per kWh (October to December 2026) the figures were:
      </p>
      <table className="article-table">
        <thead>
          <tr>
            <th>Dish</th>
            <th>Air fryer</th>
            <th>Electric oven</th>
            <th>You save</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Chips (2 portions)</td><td>0.287 kWh — 7.6p</td><td>0.863 kWh — 22.7p</td><td>15.2p</td></tr>
          <tr><td>Jacket potato</td><td>0.392 kWh — 10.3p</td><td>1.084 kWh — 28.5p</td><td>18.2p</td></tr>
          <tr><td>Roast chicken</td><td>0.54 kWh — 14.2p</td><td>1.157 kWh — 30.5p</td><td>16.2p</td></tr>
          <tr><td>Cake</td><td>0.223 kWh — 5.9p</td><td>0.71 kWh — 18.7p</td><td>12.8p</td></tr>
        </tbody>
      </table>
      <p>
        A typical 25-minute cook in a 1,750W fryer uses about 0.73 kWh — roughly 19p at that cap.
        In the US, a typical 20-minute cook costs about 5 to 7 cents at the EIA average of 18.16
        cents per kWh (August 2026). The saving comes from speed, not from low wattage: air
        fryers pull 1,400 to 2,400W, about the same as an oven, but they finish in 15 to 25
        minutes instead of 45 to 60, and they skip the 15-minute preheat. Which? puts the average
        yearly cost at about £33 for an air fryer used twice a week, against about £63 for a
        built-in oven used three times a week. Note the cap moved: from 1 January 2027 the Ofgem
        electricity cap is 32.69p per kWh, about 24% higher — multiply the figures above by 1.24
        for 2027 prices. And the honest limit: if a family meal needs two or three air fryer
        batches, one oven cycle can end up cheaper. The air fryer saves money when it replaces
        the oven, not when it runs alongside it.
      </p>

      <h2 className="article-h2" id="mistakes">
        10 mistakes to avoid
      </h2>
      <ol>
        <li><strong>Overcrowding the basket.</strong> The number one mistake. Hot air cannot reach every surface, so food steams instead of crisps. Single layer, gaps between pieces, two batches if you must.</li>
        <li><strong>Not preheating when it matters.</strong> Food dropped into a cold fryer spends its first minutes warming up instead of browning. Preheat 3 to 5 minutes for fries, breaded food and frozen snacks.</li>
        <li><strong>Cooking wet food.</strong> Pat food dry. Surface water is the top reason food turns out soft — and the reason a wet batter fails.</li>
        <li><strong>Using no oil — or far too much.</strong> No oil at all leaves food dry and pale; too much pools, smokes and makes food greasy. One to two teaspoons per batch is the range.</li>
        <li><strong>Not shaking or flipping.</strong> The element is above the food, so the top browns first. Shake small food every 5 minutes, flip large food halfway.</li>
        <li><strong>Using oven temperatures and times.</strong> An air fryer cooks faster and harder. Drop oven recipes by about 25°F (15°C) and cut the time by about 20%, and check early.</li>
        <li><strong>Using wet batter.</strong> It drips off before it can set. Use a dry crumb coating instead.</li>
        <li><strong>Blocking the vents.</strong> No clearance behind and above the fryer means overheating and a safety shut-off. Keep 5 inches clear.</li>
        <li><strong>Using metal utensils and scourers.</strong> They scratch the non-stick coating, which then peels and flakes into food. Silicone or wood only.</li>
        <li><strong>Not cleaning it.</strong> Old grease smokes, smells and ruins the next meal. Quick clean after every use, deep clean monthly.</li>
      </ol>

      <h2 className="article-h2" id="first-recipes">
        What to cook first — 3 easy recipes
      </h2>
      <p>
        Start with food that is hard to ruin and shows what the fryer does best. These three take
        one basket each and teach you the three core skills: shaking, flipping and judging
        doneness.
      </p>
      <h3 className="article-h3">1. Crispy chips (fresh potatoes)</h3>
      <p>
        Cut 2 large potatoes into chips about 1 cm thick. Soak them in cold water for 20 minutes,
        then dry them very well — this is the step most people skip, and it is the one that makes
        them crisp. Toss with 1 teaspoon of oil and a pinch of salt. Preheat to 200°C (400°F) for
        3 minutes. Cook in a single layer for 18 to 22 minutes, shaking every 5 minutes, until
        golden. Salt again while hot. If they are soft, you crowded the basket — cook half as many
        next time.
      </p>
      <h3 className="article-h3">2. Chicken thighs (boneless)</h3>
      <p>
        Pat 4 boneless thighs dry. Rub with 1 teaspoon of oil, salt, pepper, paprika and garlic
        powder. Preheat to 190°C (380°F) for 3 minutes. Place skin side down in a single layer
        and cook for 18 to 22 minutes, flipping once halfway. Check the thickest part with a
        thermometer — it must read 74°C (165°F). Rest for 3 minutes before serving. The skin
        should be crisp and the inside juicy; if the skin is pale, your fryer runs cool, so add
        2 minutes next time.
      </p>
      <h3 className="article-h3">3. Roast vegetables (broccoli and carrots)</h3>
      <p>
        Cut broccoli into even florets and carrots into 1 cm slices. Toss with 1 teaspoon of oil,
        salt and pepper. Preheat to 190°C (375°F) for 3 minutes. Cook broccoli for 8 to 10 minutes
        and carrots for 12 to 15 minutes, shaking halfway — cook them in separate batches if your
        basket is small, because they need different times. The edges should char a little; that
        is flavour, not burning. Squeeze lemon over them at the end.
      </p>

      <h2 className="article-h2" id="faq">
        Frequently asked questions
      </h2>
      {faqs.map((f) => (
        <div className="faq-item" key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2 className="article-h2" id="final">
        The bottom line
      </h2>
      <p>
        An air fryer is simple once you know the five rules: wash it and burn it off before the
        first cook, preheat for 3 to 5 minutes, cook in a single layer with space between pieces,
        use a teaspoon or two of oil and never an aerosol spray, and shake or flip halfway. Do
        that and almost everything comes out crisp — chips, wings, roast vegetables, frozen
        snacks, reheated pizza. Clean the basket after every use, deep clean it monthly, and check
        meat with a thermometer instead of guessing. The fryer will not replace your oven, but for
        the small, fast, crispy jobs it is the best tool in most kitchens. If you do not own one
        yet, start with our rankings — the{' '}
        <Link href="/best-air-fryers-uk">best air fryers UK</Link> and the{' '}
        <Link href="/best-air-fryers-usa">best air fryers USA</Link> — and if you already own
        one, the{' '}
        <Link href="/buying-guide">buying guide</Link> and{' '}
        <Link href="/how-we-test">how we test</Link> pages explain how we rank them.
      </p>
      <p>
        <strong>Next steps on this site:</strong>{' '}
        <Link href="/compare">Compare the top picks side by side</Link> ·{' '}
        <Link href="/buying-guide">Read the full buying guide</Link> ·{' '}
        <Link href="/how-we-test">How we test and rank</Link> ·{' '}
        <Link href="/reviews/cosori-turboblaze-6qt-caf-dc601">Cosori TurboBlaze 6-Qt full review</Link> ·{' '}
        <Link href="/reviews/ninja-foodi-max-dual-af400uk">Ninja AF400UK full review</Link> ·{' '}
        <Link href="/best-air-fryers-uk">Best air fryers UK</Link>
      </p>

      <AffiliateNote />

      <div className="honesty-box" aria-label="About this guide">
        <h3 className="article-h4" style={{ marginTop: 0 }}>
          About this guide
        </h3>
        <p>
          This guide was written by AirFryersBuy.com in December 2026 from manufacturer manuals
          (Ninja, Cosori, Instant, Philips, Bosch, KitchenAid), expert testing and guidance
          (Which?, Consumer Reports, Good Housekeeping, Serious Eats), food-safety guidance (USDA
          and CDC on cooking temperatures and frozen breaded chicken), CPSC recall data checked to
          19 November 2026, and published cooking-time charts. Where sources disagreed — on
          foil and parchment, on preheating, on dishwasher safety — this guide says so instead of
          picking one side. Cooking times are guidance for a preheated basket air fryer, not exact
          for every model: always check food a few minutes early and check meat with a
          thermometer. No test result, temperature or figure was invented. There are no prices in
          this guide. As an Amazon Associate, we earn from qualifying purchases.
        </p>
      </div>

      <h2 className="article-h2" id="sources">
        Sources
      </h2>
      <p className="text-sm leading-relaxed text-neutral-600">
        <a href="https://airfryerkitchen.com/how-to-use-an-air-fryer/" target="_blank" rel="noopener noreferrer">Air Fryer Kitchen — How to Use an Air Fryer</a> ·{' '}
        <a href="https://airfryerbaking.com/how-to-use-an-air-fryer/" target="_blank" rel="noopener noreferrer">Air Fryer Baking — Complete Beginner Guide</a> ·{' '}
        <a href="https://airfrycentral.com/how-to-use-an-air-fryer/" target="_blank" rel="noopener noreferrer">Air Fryer Central — Beginner’s Guide</a> ·{' '}
        <a href="https://prudentreviews.com/types-of-air-fryers/" target="_blank" rel="noopener noreferrer">Prudent Reviews — 5 Types of Air Fryers</a> ·{' '}
        <a href="https://yumtonight.com/cooking-times/air-fryer-cooking-times-chart/" target="_blank" rel="noopener noreferrer">YumTonight — Air Fryer Cooking Times Chart</a> ·{' '}
        <a href="https://www.agratefulkitchen.com/air-fryer-cooking/air-fryer-cooking-time-chart" target="_blank" rel="noopener noreferrer">A Grateful Kitchen — Cooking Time Chart</a> ·{' '}
        <a href="https://theairfryerchart.com/frozen-foods-in-the-air-fryer-chart/" target="_blank" rel="noopener noreferrer">The Air Fryer Chart — Frozen Foods</a> ·{' '}
        <a href="https://www.eatingwell.com/foods-you-should-never-cook-in-an-air-fryer-12257950" target="_blank" rel="noopener noreferrer">EatingWell — 5 Foods You Should Never Cook in an Air Fryer</a> ·{' '}
        <a href="https://www.health.com/things-you-shouldnt-put-in-an-air-fryer-11778762" target="_blank" rel="noopener noreferrer">Health — Things You Shouldn’t Put in Your Air Fryer</a> ·{' '}
        <a href="https://Www.which.co.uk/reviews/air-fryers/article/how-to-clean-an-air-fryer-aDrJl3u7waYE" target="_blank" rel="noopener noreferrer">Which? — How to Clean an Air Fryer</a> ·{' '}
        <a href="https://www.bosch-home.co.uk/customer-service/get-support/air-fryers/cleaning" target="_blank" rel="noopener noreferrer">Bosch — Cleaning Your Air Fryer</a> ·{' '}
        <a href="https://airfryertimeandtemp.com/why-does-my-air-fryer-smoke" target="_blank" rel="noopener noreferrer">Air Fryer Time and Temp — Why Does My Air Fryer Smoke?</a> ·{' '}
        <a href="https://airfryerbaking.com/best-oils-for-an-air-fryer/" target="_blank" rel="noopener noreferrer">Air Fryer Baking — Best Oils for an Air Fryer</a> ·{' '}
        <a href="https://navicci.com/parchment-paper-and-foil-in-air-fryer/" target="_blank" rel="noopener noreferrer">Navicci — Foil and Parchment in an Air Fryer</a> ·{' '}
        <a href="https://airfryerbaking.com/how-to-reheat-food-in-an-air-fryer/" target="_blank" rel="noopener noreferrer">Air Fryer Baking — How to Reheat Food in an Air Fryer</a> ·{' '}
        <a href="https://productbible.com/blog/air-fryer-recalls" target="_blank" rel="noopener noreferrer">ProductBible — Air Fryer Recalls 2026</a> ·{' '}
        <a href="https://hearthandlawn.co.uk/home-and-warmth/best-air-fryer-uk/" target="_blank" rel="noopener noreferrer">Hearth &amp; Lawn — Air Fryer vs Oven Costs (Which? figures)</a> ·{' '}
        <a href="https://penceperhour.co.uk/air-fryer-running-cost.html" target="_blank" rel="noopener noreferrer">Pence Per Hour — Air Fryer Running Cost UK</a>
      </p>
      <p className="text-sm text-neutral-500">
        SEO: target keyword “how to use an air fryer”. Meta title: “How to Use an Air Fryer (2027)
        — Setup, First Use &amp; Cooking Guide | AirFryersBuy.com”. Meta description: see the
        metadata at the top of this page. Update this page, do not publish a duplicate “how to
        use an air fryer” page. Cooking times are guidance, not exact for every model. No test
        results were invented.
      </p>
    </article>
  );
}
