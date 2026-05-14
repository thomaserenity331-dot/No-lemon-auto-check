/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': '#0d1b34',
        'gold': '#ffb800',
        'cream': '#fffaf0',
      },
    },
  },
  plugins: [],
}