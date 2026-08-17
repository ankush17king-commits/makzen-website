/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        makzen: {
          saffron: '#E88912',
          orange: '#C9650A',
          cream: '#FFF8EC',
          green: '#174A35',
          beige: '#F5EBDD',
          charcoal: '#27231F',
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
