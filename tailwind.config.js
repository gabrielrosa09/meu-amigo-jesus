/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chapel: {
          950: '#07090E',
          900: '#0C0F18',
          800: '#121828',
          700: '#1A2336',
          600: '#243247',
        },
        gold: {
          200: '#F5E4BE',
          300: '#EDD5A5',
          400: '#D9B070',
          500: '#C49040',
          600: '#9E6C28',
          700: '#784E18',
        },
        parchment: {
          50:  '#FDFAF4',
          100: '#F8F2E3',
          200: '#EDE1C8',
          300: '#D4C4A0',
          400: '#B8987A',
          500: '#8A6D4E',
          600: '#5E4A30',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
      backgroundImage: {
        'chapel-ambient': `
          radial-gradient(ellipse 120% 55% at 50% 110%, rgba(160, 88, 18, 0.22) 0%, transparent 65%),
          radial-gradient(ellipse 60% 45% at 8%  90%,  rgba(110, 60, 10, 0.12) 0%, transparent 55%),
          radial-gradient(ellipse 70% 70% at 85% 5%,   rgba(25, 35, 75, 0.18) 0%, transparent 60%),
          linear-gradient(180deg, #07090E 0%, #0A0C15 60%, #0E0A08 100%)
        `,
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%':       { opacity: '1'   },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
