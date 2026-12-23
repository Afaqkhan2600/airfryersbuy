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
}

// Kept for compatibility — flat list of the main pages.
export const mainNav: SiteLink[] = [
  { label: 'Best UK', href: '/best-air-fryers-uk' },
  { label: 'Best USA', href: '/best-air-fryers-usa' },
  { label: 'Best EU', href: '/best-air-fryers-eu' },
  { label: 'Best Budget', href: '/best-budget-air-fryer' },
  { label: 'Compare', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide' },
  { label: 'How to Use', href: '/how-to-use-an-air-fryer' },
  { label: 'How We Test', href: '/how-we-test' },
];

export const bestByCountry: SiteLink[] = [
  { label: 'Best Air Fryers USA', href: '/best-air-fryers-usa', note: 'Top picks, US prices in $' },
  { label: 'Best Air Fryers UK', href: '/best-air-fryers-uk', note: 'Top picks, UK prices in £' },
  { label: 'Best Air Fryers EU', href: '/best-air-fryers-eu', note: 'EU models, prices in €' },
  { label: 'Best Budget Air Fryer', href: '/best-budget-air-fryer', note: 'Best value under $100 / £80' },
];

export const bestByNeed: SiteLink[] = [
  { label: 'Best Dual Basket', href: '/best-dual-basket-air-fryer', note: 'Two baskets, sync cooking' },
  { label: 'Best Glass Air Fryer', href: '/best-glass-air-fryer', note: 'Non-toxic, no PFAS coating' },
  { label: 'Best Ninja Air Fryer', href: '/best-ninja-air-fryer', note: 'Every Ninja ranked' },
  { label: 'Best for Family of 4', href: '/best-air-fryer-for-family-of-4', note: 'Big enough for dinner' },
];

export const featuredGuide = {
  eyebrow: 'New Guide',
  title: 'Best Glass Air Fryer 2027',
  text: '10 models compared — true glass vs window traps, PFAS plate truth, cooking times and electricity cost.',
  href: '/best-glass-air-fryer',
  cta: 'Read the ranking',
};

export const guidesNav: SiteLink[] = [
  { label: 'Buying Guide', href: '/buying-guide', note: 'Size, watts, coating' },
  { label: 'How to Use an Air Fryer', href: '/how-to-use-an-air-fryer', note: 'Beginner steps' },
];

export const footerRankings: SiteLink[] = [
  { label: 'Best Air Fryers UK', href: '/best-air-fryers-uk' },
  { label: 'Best Air Fryers USA', href: '/best-air-fryers-usa' },
  { label: 'Best Air Fryers EU', href: '/best-air-fryers-eu' },
  { label: 'Best Budget Air Fryer', href: '/best-budget-air-fryer' },
  { label: 'Best Ninja Air Fryer', href: '/best-ninja-air-fryer' },
  { label: 'Best Air Fryer for Family of 4', href: '/best-air-fryer-for-family-of-4' },
  { label: 'Best Dual Basket Air Fryer', href: '/best-dual-basket-air-fryer' },
  { label: 'Best Glass Air Fryer', href: '/best-glass-air-fryer' },
];

export const footerGuides: SiteLink[] = [
  { label: 'Compare All', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide' },
  { label: 'How to Use an Air Fryer', href: '/how-to-use-an-air-fryer' },
];

export const footerAbout: SiteLink[] = [
  { label: 'How We Test', href: '/how-we-test' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];
