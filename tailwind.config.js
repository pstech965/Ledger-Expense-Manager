/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      'xs': '390px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cream: { 50: '#fdfcf8', 100: '#f9f5ec', 200: '#f2e9d4' },
        ink:   { 900: '#1a1208', 800: '#2d2010', 700: '#3d2e18', 600: '#5c4a2a' },
        gold:  { 400: '#d4a840', 500: '#c49a2e', 600: '#a67f20' },
        moss:  { 500: '#4a7c59', 600: '#3d6b4a', 700: '#2f5438' },
        rose:  { 400: '#e07070', 500: '#d45a5a', 600: '#b84545' },
      },
      boxShadow: {
        ledger:        '3px 3px 0px 0px rgba(26,18,8,0.14)',
        'ledger-hover':'5px 5px 0px 0px rgba(26,18,8,0.18)',
        card:          '0 2px 16px rgba(26,18,8,0.07)',
      },
    },
  },
  plugins: [],
}
