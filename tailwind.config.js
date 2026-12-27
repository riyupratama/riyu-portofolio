/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a085",
        primaryHover: "#1abc9c",
        whiteSmoke: "#ecf0f1",
      }
    },
  },
  plugins: [],
}

