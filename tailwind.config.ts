import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        night: "#071426",
        deep: "#102B45",
        petroleum: "#174B68",
        steel: "#397D98",
        light: "#A8C7D5",
        cold: "#F0F3F5",
        cyan: "#5FE0FF",
        accent: "#22C3F0",
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
