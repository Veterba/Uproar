import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAF7',
        bgAlt: '#F4F1EB',
        ink: '#0A0A0A',
        mute: '#6B7280',
        warm: '#C2410C',
        deep: '#1F3A5F',
        rule: '#E5E5E0',
        // Identity accents — used sparingly, in defined places only
        'accent-cool': '#2563EB',
        'accent-purple': '#6D28D9',
        'accent-green': '#15803D',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
