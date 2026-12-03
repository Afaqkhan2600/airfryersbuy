import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        paper: '#ffffff',
        smoke: '#f4f4f2',
        line: '#e5e5e0',
        accent: {
          DEFAULT: '#ff4d00',
          dark: '#d63e00',
          soft: '#fff1ea',
        },
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
      },
      fontFamily: {
        // Monolith Ranked — bold Swiss type. System stack keeps the build
        // offline-safe; the look comes from weight, size and tight tracking.
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'system-ui', 'sans-serif'],
        display: ['"Arial Black"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(10,10,10,.08), 0 8px 24px rgba(10,10,10,.06)',
        hard: '6px 6px 0 0 #0a0a0a',
      },
    },
  },
  plugins: [],
};
export default config;
