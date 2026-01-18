/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef3e2',
          100: '#fde4b9',
          200: '#fcd38c',
          300: '#fbc25f',
          400: '#fab43d',
          500: '#f9a825',
          600: '#f59c21',
          700: '#ef8f1c',
          800: '#e98218',
          900: '#df6b10',
        }
      }
    },
  },
  plugins: [],
}
