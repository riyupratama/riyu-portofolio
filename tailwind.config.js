/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f6655",
        primaryHover: "#0b5547",
        whiteSmoke: "#ecf0f1",
      }
    },
  },
  plugins: [],
}

