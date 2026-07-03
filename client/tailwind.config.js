/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: "#111827",
        panel: "#172033",
        line: "#2b3548",
        accent: "#14b8a6",
        warn: "#f59e0b"
      }
    }
  },
  plugins: []
};
