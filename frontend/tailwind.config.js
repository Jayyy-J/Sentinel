/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    transparent: "transparent",
    current: "currentColor",
    extend: {
      colors: {
        // tremor-brand: "#3b82f6", // blue-500
        // tremor-background: "#0f172a", // slate-900
        // tremor-content: "#94a3b8", // slate-400
      },
    },
  },
  plugins: [],
}
