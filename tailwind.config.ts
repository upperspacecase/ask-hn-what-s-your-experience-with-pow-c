import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#efe8d8",
        paperDeep: "#e7dfc9",
        ink: "#151311",
        inkSoft: "#3a332c",
        rule: "#151311",
        accent: "#b2311c",
      },
      fontFamily: {
        display: ['"GT Sectra"', '"Canela Deck"', '"Playfair Display"', "Georgia", "serif"],
        serif: ['"Source Serif Pro"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
