/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1a3d2b",
        cream: "#f5f0e8",
        sage: "#8fbc8f",
        bark: "#6b4f3b"
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        sans: ["DM Sans", "sans-serif"]
      },
      boxShadow: {
        soft: "0 8px 28px rgba(26, 61, 43, 0.08)"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        fadeInUp: "fadeInUp 320ms ease-out"
      }
    }
  },
  plugins: []
};
