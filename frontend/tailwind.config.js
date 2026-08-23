/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111827",
        secondary: "#6B7280",
        border: "#E5E7EB",
        background: "#F8F9FA",
      },

      maxWidth: {
        container: "1330px",
      },
    },
  },
  plugins: [],
}

