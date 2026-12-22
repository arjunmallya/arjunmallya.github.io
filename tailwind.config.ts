import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slatebg: {
          primary: '#FFFFFF',
          secondary: '#F4F7FB',
          border: '#E2E8F0',
        },
        accent: {
          blue: '#2563EB',
          cyan: '#0284C7',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
