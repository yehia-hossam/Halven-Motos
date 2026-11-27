import type { Config } from "tailwindcss";

// Colors read CSS variables injected from src/config/theme.ts, so a buyer re-brands in one place.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--c-ink)", bone: "var(--c-bone)", accent: "var(--c-accent)",
        steel: "var(--c-steel)", line: "var(--c-line)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
