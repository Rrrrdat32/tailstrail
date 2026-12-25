import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // TailsTrail palette, taken from the logo
        forest: { DEFAULT: "#114B1A", pine: "#0B3612", soft: "#E7EFE8" },
        trail: { DEFAULT: "#FF5500", deep: "#E04B00", soft: "#FFEDE3" },
        sand: { DEFAULT: "#FAF9F6", deep: "#F1EEE7" },
        ink: { DEFAULT: "#1F2421", soft: "#4A524D" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "80rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(17,75,26,0.06), 0 8px 24px -12px rgba(17,75,26,0.18)",
        lift: "0 2px 4px rgba(17,75,26,0.08), 0 18px 40px -16px rgba(17,75,26,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
