import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      colors: {
        charcoal: "#1A1C1B",
        parchment: "#F4F1ED",
        "parchment-light": "#F9F9F8",
        gold: "#8C835E",
        "gold-light": "#EEE3B7",
        surface: "#F3F4F2",
        "surface-dim": "#D9DAD8",
        outline: "#747876",
        "outline-light": "#C4C7C4",
      },
      maxWidth: {
        container: "1280px",
      },
      letterSpacing: {
        caps: "0.1em",
      },
    },
  },
  plugins: [],
};

export default config;
