import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#06080b",
          900: "#0a0d12",
          850: "#0e1218",
          800: "#131922",
          700: "#1b232e",
          600: "#26303d",
        },
        forge: {
          400: "#ff9a4d",
          500: "#ff7a1a",
          600: "#e8620a",
        },
        steel: {
          300: "#9fb3c8",
          400: "#7d93aa",
          500: "#5d7389",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
    },
  },
  plugins: [],
};

export default config;
