/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./assets/public/**/*.html"],
  theme: {
    extend: {
      screens: {
        xs: "480px", // your custom screen
      },
    },
  },
  plugins: [],
};
