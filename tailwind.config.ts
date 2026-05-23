import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  "#fdf9ee",
          100: "#f9edcc",
          200: "#f3d98a",
          300: "#ecc048",
          400: "#d4a017",
          500: "#b8860b",
          600: "#9a6f09",
          700: "#7d5a07",
          800: "#644808",
          900: "#4a340a",
        },
        obsidian: "#0a0a0a",
        ivory:    "#fafaf8",
        smoke:    "#f2f2ef",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body:    ["var(--font-body)",    "sans-serif"],
        mono:    ["var(--font-mono)",    "monospace"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      letterSpacing: {
        "widest-xl": "0.25em",
        "widest-2xl": "0.35em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.25, 0.1, 0.25, 1.0)",
        reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        lineGrow: {
          "0%":   { width: "0%" },
          "100%": { width: "100%" },
        },
      },
      animation: {
        shimmer:  "shimmer 3s linear infinite",
        fadeUp:   "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        scaleIn:  "scaleIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        lineGrow: "lineGrow 1s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
