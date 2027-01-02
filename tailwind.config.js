/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        card: "0 4px 6px rgba(0, 0, 0, 0.3)",
        "card-hover": "0 10px 20px rgba(0,0,0,.7)",
      },
    },
    fontFamily: {
      sans: ["Raleway", "sans-serif"],
      serif: ["Raleway", "serif"],
    },
    colors: {
      white: "#fff",
      black: "#000",
      yellow: "#e9d5a1",
      "gray-dark": "#353239",
      body: "#212529",
      gray: "#8492a6",
      "gray-light": "#d3dce6",
      // Home page colors, defined for both themes in src/index.css.
      page: "var(--page)",
      card: "var(--card)",
      ink: "var(--ink)",
      soft: "var(--soft)",
      chip: "var(--chip)",
      btn: "var(--btn)",
      "btn-ink": "var(--btn-ink)",
    },
  },
  plugins: [],
};
