/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#070709',
          light: '#0C0D12',
          surface: '#111319',
          elevated: '#161922',
        },
        accent: {
          DEFAULT: '#C6F432',
          dim: '#A8D124',
          soft: 'rgba(198, 244, 50, 0.12)',
          border: 'rgba(198, 244, 50, 0.35)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 24px 64px -20px rgba(0, 0, 0, 0.75)',
        card: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset',
      },
      backgroundImage: {
        'subtle-grid':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      animation: {
        'pulse-slow': 'pulse 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
