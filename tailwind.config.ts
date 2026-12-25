import type { Config } from "tailwindcss";

// TailsTrail field-guide tokens. See DESIGN_SYSTEM.md.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#114B1A", deep: "#0B3612", pine: "#0B3612", mist: "#DDE7DE" },
        trail: { DEFAULT: "#FF5500", deep: "#D94800", glow: "#FFE3D3" },
        sand: { DEFAULT: "#F6F4EF", deep: "#ECE8DE" },
        paper: "#FFFFFF",
        coal: { DEFAULT: "#181C19", soft: "#2A302B" },
        ink: { DEFAULT: "#181C19", soft: "#4D554F" },
        line: "#D6D1C4",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "84rem",
      },
      boxShadow: {
        hard: "5px 5px 0 0 #181C19",
        "hard-sm": "3px 3px 0 0 #181C19",
        "hard-trail": "5px 5px 0 0 #FF5500",
        "hard-forest": "5px 5px 0 0 #114B1A",
      },
    },
  },
  plugins: [],
};

export default config;
