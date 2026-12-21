import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#050608',
          900: '#080A0F',
          850: '#0D1017',
          800: '#131722',
          700: '#1B2030',
        },
        bone: {
          50: '#F8FAFC',
          100: '#F1F4F9',
          200: '#CBD5E1',
          400: '#8B97AB',
          500: '#64748B',
        },
        titanium: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
        },
        champagne: {
          300: '#EBD1A7',
          400: '#D8B37C',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'radial-faint':
          'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.08), transparent 60%)',
        'grid-subtle':
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
