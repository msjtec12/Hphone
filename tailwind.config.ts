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
        obsidian: "#0D0D0D",
        graphite: "#141414",
        charcoal: "#1C1C1E",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F3E5AB",
          dark: "#AA8220",
        },
        silver: "#A1A1AA",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 30px -10px rgba(212, 175, 55, 0.25)",
        "gold-sm": "0 0 16px -6px rgba(212, 175, 55, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
