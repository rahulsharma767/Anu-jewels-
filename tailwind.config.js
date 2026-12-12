/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0b1f1b', 2: '#0f2923', 3: '#12302a', deep: '#081714' },
        gold: { DEFAULT: '#cfac66', light: '#e6c98a', dark: '#a8863f' },
        cream: '#f2ede0',
        muted: '#a9bab3',
        warm: { DEFAULT: '#17120a', 2: '#211a0e' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
      },
      maxWidth: { site: '1088px' },
      borderColor: { hair: 'rgba(207,172,102,.3)' },
      transitionTimingFunction: { lux: 'cubic-bezier(.22,1,.36,1)' },
      letterSpacing: { label: '.24em', wide2: '.32em' },
    },
  },
  plugins: [],
}
