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
        ivory: "#F5F0E8",
        "ivory-dim": "#EAE2D4",
        ink: "#19151F",
        "ink-soft": "#2B2436",
        plum: "#382344",
        vermilion: "#FF5638",
        violet: "#7757E8",
        lime: "#C6E86B",
        muted: "#6B6178",
        "muted-light": "#B7AEC4",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "editorial-mesh":
          "radial-gradient(at 15% 18%, rgba(255, 86, 56, 0.16) 0px, transparent 52%), radial-gradient(at 86% 24%, rgba(119, 87, 232, 0.22) 0px, transparent 50%), radial-gradient(at 60% 85%, rgba(198, 232, 107, 0.14) 0px, transparent 52%)",
      },
    },
  },
  plugins: [],
};

export default config;
