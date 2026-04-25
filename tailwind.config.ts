import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        sage: {
          DEFAULT: "#9caa8a",
          light: "#b5c09e",
          dark: "#7d8c6e",
          pale: "#e8ebe4",
        },
        brown: {
          DEFAULT: "#8b7355",
          light: "#a68b6a",
          dark: "#6b5a45",
        },
        cream: {
          DEFAULT: "#f5f4ef",
          dark: "#e8e6df",
        },
        silk: "#f2ceba",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      animation: {
        "fade-up": "fade-up 0.8s var(--ease-out) forwards",
        "silk-wave": "silk-wave 12s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(12px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "silk-wave": {
          "0%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "35%": { transform: "translate3d(-4%, 3%, 0) scale(1.04)" },
          "70%": { transform: "translate3d(3%, -2%, 0) scale(0.98)" },
          "100%": { transform: "translate3d(0, 0, 0) scale(1)" },
        },
      },
    },
  },
  plugins: [],
}

export default config
