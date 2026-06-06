/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blood-red': '#B91C1C',
        'blood-red-dark': '#991B1B',
        'blood-red-light': '#DC2626',
      },
    },
  },
  plugins: [],
}
