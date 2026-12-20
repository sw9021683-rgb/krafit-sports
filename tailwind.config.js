/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#101110", lime: "#c7f31d" }, fontFamily: { display: ["Barlow Condensed", "sans-serif"], body: ["DM Sans", "sans-serif"] } } },
  plugins: []
};