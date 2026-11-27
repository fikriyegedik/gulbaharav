import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D32',
          dark: '#102A23',
          light: '#1E5244',
        },
        gold: {
          DEFAULT: '#C2A878',
          light: '#D4BF9A',
          dark: '#A8905F',
        },
        ivory: '#F7F5EF',
        charcoal: '#242824',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['4.5rem', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        h1: ['3.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        h2: ['2.35rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        h3: ['1.65rem', { lineHeight: '1.3' }],
        h4: ['1.25rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        body: ['1rem', { lineHeight: '1.75' }],
        small: ['0.875rem', { lineHeight: '1.6' }],
      },
      maxWidth: {
        article: '960px',
        content: '1200px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
    },
  },
  plugins: [typography],
};

export default config;
