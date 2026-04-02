import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#006F42',
        'primary-dark': '#005a35',
        'primary-light': '#008f55',
        secondary: '#2C3E50',
        accent: '#E67E22',
        purple: '#9B59B6',
        petrol: '#008B8B',
        gold: '#D4AF37',
        'gold-light': '#F4D03F',
      },
    },
  },
  plugins: [],
};

export default config;
