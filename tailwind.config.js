/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,tsx,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFB6C1', // Light pink for cat theme
          dark: '#FF99AA',
        },
        secondary: {
          DEFAULT: '#B0E0E6', // Powder blue
          dark: '#9AC0CD',
        },
        accent: '#FFF0F5', // Lavender blush
      }
    },
  },
  plugins: [],
}
