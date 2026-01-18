/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // "Inter" will now be the default sans-serif font for your whole app
        sans: ['Inter', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}
