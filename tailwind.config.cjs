/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // keep this
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('daisyui'),
  ],
  daisyui: {
    themes: ["dark"], // ⛔ Only use the "dark" theme
    darkTheme: "dark",
    logs: false,
  },
};
