/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: "#1F3B4D",
        accent: "#0078D7",
        neutral: "#F4F6F8",
        secondary: "#5A6772",
        highlight: "#A6E3D4",
        white: "#FFFFFF",
        black: "#000000",
      },
    },
  },
  plugins: [],
};
