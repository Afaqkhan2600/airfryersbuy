// The site's menus — ONE list drives them all.
//
// To add a new page to the menus, add ONE line in the right list below:
//   { label: 'Your Page', href: '/your-page' }
//
// - mainNav ......... top bar (desktop + mobile menu)
// - footerRankings .. footer "Rankings" column
// - footerAbout ..... footer "About" column
//
// The header and footer both read this file, so the link appears everywhere
// by itself — no other file needs editing. (The sitemap is separate:
// app/sitemap.ts, which is updated when a page is created.)

export const mainNav = [
  { label: 'Best UK', href: '/best-air-fryers-uk' },
  { label: 'Best USA', href: '/best-air-fryers-usa' },
  { label: 'Best Budget', href: '/best-budget-air-fryer' },
  { label: 'Compare', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide' },
  { label: 'How to Use', href: '/how-to-use-an-air-fryer' },
  { label: 'How We Test', href: '/how-we-test' },
];

export const footerRankings = [
  { label: 'Best Air Fryers UK', href: '/best-air-fryers-uk' },
  { label: 'Best Air Fryers USA', href: '/best-air-fryers-usa' },
  { label: 'Best Budget Air Fryer', href: '/best-budget-air-fryer' },
  { label: 'Best Ninja Air Fryer', href: '/best-ninja-air-fryer' },
  { label: 'Best Air Fryer for Family of 4', href: '/best-air-fryer-for-family-of-4' },
  { label: 'Compare All', href: '/compare' },
  { label: 'Buying Guide', href: '/buying-guide' },
  { label: 'How to Use an Air Fryer', href: '/how-to-use-an-air-fryer' },
];

export const footerAbout = [
  { label: 'How We Test', href: '/how-we-test' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];
