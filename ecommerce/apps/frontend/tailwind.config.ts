import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0f172a',
          700: '#1e293b',
        },
        sand: '#f6f2ec',
        coral: '#ff6f5e',
        mint: '#1dd3b0',
      },
    },
  },
  plugins: [],
};

export default config;
