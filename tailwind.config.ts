import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        jungle: {
          50: "#f2f9f5",
          100: "#e0f2e8",
          200: "#c2e4d2",
          300: "#96ceb3",
          400: "#63b08e",
          500: "#3d9370",
          600: "#2d7659",
          700: "#255e48",
          800: "#1f4c3a",
          900: "#1a3f31",
          950: "#0c231a",
        },
        gold: {
          50: "#faf8f1",
          100: "#f4eedd",
          200: "#e9dbba",
          300: "#dec18e",
          400: "#d3a763",
          500: "#c58f44",
          600: "#aa7336",
          700: "#89552d",
          800: "#70442a",
          900: "#5d3826",
          accent: "#C5A880",
          light: "#E5D4B8",
          dark: "#8F7249",
        },
        sand: {
          50: "#faf9f6",
          100: "#f4f1ea",
          200: "#e7e2d6",
          300: "#d4ccb9",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #DFBA7F 0%, #C5A880 50%, #9F7E50 100%)',
        'jungle-gradient': 'linear-gradient(180deg, rgba(12,35,26,0) 0%, rgba(12,35,26,0.85) 100%)',
        'hero-overlay': 'linear-gradient(180deg, rgba(12,35,26,0.3) 0%, rgba(12,35,26,0.7) 100%)',
      }
    },
  },
  plugins: [],
};
export default config;
