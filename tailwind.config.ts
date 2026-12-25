import type { Config } from "tailwindcss";

// TailsTrail joyful pet storefront tokens. See DESIGN_SYSTEM.md.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#114B1A", deep: "#0B3612", pine: "#0B3612", mist: "#E3EEE4" },
        trail: { DEFAULT: "#FF5500", deep: "#D94800", glow: "#FFE6D9" },
        sand: { DEFAULT: "#FAF9F6", deep: "#F2EEE5" },
        paper: "#FFFFFF",
        coal: { DEFAULT: "#1F2421", soft: "#2E3430" },
        ink: { DEFAULT: "#1F2421", soft: "#555D58" },
        line: "#E5E0D5",
        butter: "#FFE7A8",
        sky: "#D7EBF5",
        blush: "#FFDCCF",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-rounded", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "80rem",
      },
      borderRadius: {
        blob: "2rem",
      },
      boxShadow: {
        pop: "4px 5px 0 0 #1F2421",
        "pop-sm": "2px 3px 0 0 #1F2421",
        "pop-trail": "4px 5px 0 0 #FF5500",
        "pop-forest": "4px 5px 0 0 #114B1A",
        soft: "0 10px 30px -12px rgba(31, 36, 33, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
