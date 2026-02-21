import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        chronos: {
          bg: '#0a0e1a',
          card: '#111827',
          'card-hover': '#1a2235',
          border: '#1f2937',
          gold: '#d4a843',
          'gold-light': '#e8c36a',
          red: '#dc2626',
          green: '#22c55e',
          blue: '#3b82f6',
          muted: '#9ca3af',
        },
      },
      fontFamily: {
        sans: ['var(--font-pretendard)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-urgent': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(212, 168, 67, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(212, 168, 67, 0.6)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
