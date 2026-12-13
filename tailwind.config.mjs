/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101512",
        surface: "#171e19",
        lime: "#c3f56a",
        mint: "#78ddb3",
      },
    },
  },
  plugins: [],
};
