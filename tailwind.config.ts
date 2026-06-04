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
          DEFAULT: "var(--gold-primary)",
          light: "var(--gold-light)",
          muted: "var(--gold-muted)",
        },
        brown: {
          deep: "var(--brown-deep)",
          mid: "var(--brown-mid)",
          surface: "var(--brown-surface)",
        },
        cream: {
          DEFAULT: "var(--cream)",
          muted: "var(--cream-muted)",
        },
        accent: "var(--red-accent)",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        body: ["var(--font-cormorant)", "serif"],
        accent: ["var(--font-cinzel)", "serif"],
        ui: ["var(--font-outfit)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
