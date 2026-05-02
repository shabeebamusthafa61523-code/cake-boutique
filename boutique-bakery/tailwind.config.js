/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDFB",    // Brighter, cleaner cream for the background
        cherry: "#FF3131",   // The vibrant red from your logo
        cocoa: "#432818",    // The deep brown from the "Sajna's" text
        biscuit: "#BB9457",  // A soft secondary accent for borders
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"], // For that elegant script feel
        poppins: ["'Poppins'", "sans-serif"],
      },
    },
  },
  plugins: [],
}