/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#062C22',
          forest: '#0B4635',
          primary: '#106B50',
          light: '#E6F2EE',
        },
        gold: {
          antique: '#C5A059',
          bright: '#D4AF37',
          muted: '#8C6D32',
          soft: '#F9F4E8',
        },
        parchment: {
          cream: '#FAF7F0',
          sand: '#F2ECE1',
          dark: '#0A0F0D',
          cardDark: '#111A17',
        },
      },
      fontFamily: {
        serif: ['"Amiri"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
