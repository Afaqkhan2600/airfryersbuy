// The site's menus — ONE list drives them all.
//
// To add a new page to the menus, add ONE line in the right list below:
//   { label: 'Your Page', href: '/your-page', note: 'One short line' }
//
// - bestByCountry ... navbar mega menu, "By Country" column
// - bestByNeed ...... navbar mega menu, "By Need" column
// - featuredGuide ... orange card in the mega menu (newest guide)
// - guidesNav ....... navbar "Guides" dropdown
// - footerRankings .. footer "Rankings" column (Best articles only)
// - footerGuides .... footer "Guides" column (other articles/pages)
// - footerAbout ..... footer "About" column
//
// The top bar itself never grows: new Best guides go in the mega menu
// columns + footerRankings, new how-to guides go in guidesNav +
// footerGuides. (The sitemap is separate: app/sitemap.ts, which is
// updated when a page is created.)

export interface SiteLink {
  label: string;
  href: string;
  note?: string;
  /** Hover tooltip for the link (title attribute). */
  title?: string;
}

// Kept for compatibility — flat list of the main pages.
export const mainNav: SiteLink[] = [
  { label: 'Best UK', href: '/best-air-fryers-uk' },
  { label: 'Best USA', href: '/best-air-fryers-usa' },
  { label: 'Best EU', href: '/best-air-fryers-eu' },
  { label: 'Best Budget', href: '/best-budget-air-fryer' },
  { label: 'Compare', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide', title: 'Air fryer buying guide — size, watts and coating explained' },
  { label: 'How to Use', href: '/how-to-use-an-air-fryer' },
  { label: 'How We Test', href: '/how-we-test', title: 'How we test and rank air fryers' },
];

export const bestByCountry: SiteLink[] = [
  { label: 'Best Air Fryers USA', href: '/best-air-fryers-usa', note: 'Top picks, US prices in $', title: 'Best air fryers USA 2027 — top picks with US prices in dollars' },
  { label: 'Best Air Fryers UK', href: '/best-air-fryers-uk', note: 'Top picks, UK prices in £', title: 'Best air fryers UK 2027 — top picks with UK prices in pounds' },
  { label: 'Best Air Fryers EU', href: '/best-air-fryers-eu', note: 'EU models, prices in €', title: 'Best air fryers EU 2027 — EU models, EUR prices, 220–240V' },
  { label: 'Best Budget Air Fryer', href: '/best-budget-air-fryer', note: 'Best value under $100 / £80', title: 'Best budget air fryer — best value picks under $100 / £80' },
];

export const bestByNeed: SiteLink[] = [
  { label: 'Best Dual Basket', href: '/best-dual-basket-air-fryer', note: 'Two baskets, sync cooking', title: 'Best dual basket air fryer — two baskets with sync cooking' },
  { label: 'Best Glass Air Fryer', href: '/best-glass-air-fryer', note: 'Non-toxic, no PFAS coating', title: 'Best glass air fryer 2027 — non-toxic picks without PFAS coating' },
  { label: 'Best Ninja Air Fryer', href: '/best-ninja-air-fryer', note: 'Every Ninja ranked', title: 'Best Ninja air fryer — every Ninja model ranked' },
  { label: 'Best for Family of 4', href: '/best-air-fryer-for-family-of-4', note: 'Big enough for dinner', title: 'Best air fryer for a family of 4 — big enough for dinner' },
  { label: 'Ninja vs Cosori', href: '/ninja-vs-cosori-air-fryer', note: '4 battles, clear winners', title: 'Ninja vs Cosori air fryer 2027 — which one is better?' },
];

export const featuredGuide = {
  eyebrow: 'New Guide',
  title: 'Ninja vs Cosori Air Fryer 2027',
  text: '4 battles, 8 models, clear winners — Cosori wins one basket, Ninja wins dual drawers and glass.',
  href: '/ninja-vs-cosori-air-fryer',
  cta: 'Read the battle',
  linkTitle: 'Ninja vs Cosori air fryer 2027 — which one is better?',
};

export const guidesNav: SiteLink[] = [
  { label: 'Buying Guide', href: '/buying-guide', note: 'Size, watts, coating', title: 'Air fryer buying guide — size, watts and coating explained' },
  { label: 'How to Use an Air Fryer', href: '/how-to-use-an-air-fryer', note: 'Beginner steps', title: 'How to use an air fryer — beginner steps, cooking times and temperatures' },
];

export const footerRankings: SiteLink[] = [
  { label: 'Best Air Fryers UK', href: '/best-air-fryers-uk', title: 'Best air fryers UK 2027 — top picks with UK prices in pounds' },
  { label: 'Best Air Fryers USA', href: '/best-air-fryers-usa', title: 'Best air fryers USA 2027 — top picks with US prices in dollars' },
  { label: 'Best Air Fryers EU', href: '/best-air-fryers-eu', title: 'Best air fryers EU 2027 — EU models, EUR prices, 220–240V' },
  { label: 'Best Budget Air Fryer', href: '/best-budget-air-fryer', title: 'Best budget air fryer — best value picks under $100 / £80' },
  { label: 'Best Ninja Air Fryer', href: '/best-ninja-air-fryer', title: 'Best Ninja air fryer — every Ninja model ranked' },
  { label: 'Best Air Fryer for Family of 4', href: '/best-air-fryer-for-family-of-4', title: 'Best air fryer for a family of 4 — big enough for dinner' },
  { label: 'Best Dual Basket Air Fryer', href: '/best-dual-basket-air-fryer', title: 'Best dual basket air fryer — two baskets with sync cooking' },
  { label: 'Best Glass Air Fryer', href: '/best-glass-air-fryer', title: 'Best glass air fryer 2027 — non-toxic picks without PFAS coating' },
  { label: 'Ninja vs Cosori Air Fryer', href: '/ninja-vs-cosori-air-fryer', title: 'Ninja vs Cosori air fryer 2027 — which one is better?' },
];

export const footerGuides: SiteLink[] = [
  { label: 'Compare All', href: '/compare', title: 'Compare all air fryers side by side — scores, size and price' },
  { label: 'Buying Guide', href: '/buying-guide', title: 'Air fryer buying guide — size, watts and coating explained' },
  { label: 'How to Use an Air Fryer', href: '/how-to-use-an-air-fryer', title: 'How to use an air fryer — beginner steps, cooking times and temperatures' },
];

export const footerAbout: SiteLink[] = [
  { label: 'How We Test', href: '/how-we-test', title: 'How we test and rank air fryers' },
  { label: 'About Us', href: '/about', title: 'About AirFryersBuy — who we are and how we rank' },
  { label: 'Contact', href: '/contact', title: 'Contact AirFryersBuy' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure', title: 'Affiliate disclosure — how we earn from Amazon links' },
  { label: 'Privacy Policy', href: '/privacy-policy', title: 'AirFryersBuy privacy policy' },
];
