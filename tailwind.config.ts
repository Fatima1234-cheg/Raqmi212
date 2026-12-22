import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#071426",
        deep: "#102B45",
        petrol: "#174B68",
        steel: "#397D98",
        lightblue: "#A8C7D5",
        cool: "#F0F3F5",
        electric: "#38E1FF",
        cyan: "#5FE0FF",
      },
      fontFamily: {
        display: ["Montserrat", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        arabic: ["Noto Kufi Arabic", "Tahoma", "sans-serif"],
      },
      letterSpacing: {
        label: "0.28em",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(60% 60% at 70% 20%, rgba(56,225,255,0.16), transparent 70%)",
        "grid-lines":
          "linear-gradient(to right, rgba(168,199,213,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,199,213,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-soft": {
          "0%,100%": { opacity: "0.35" },
          "50%": { opacity: "0.75" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "35%": { opacity: "1" },
          "70%": { transform: "translateY(14px)", opacity: "0" },
          "100%": { opacity: "0" },
        },
        "draw-line": {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 6s ease-in-out infinite",
        "scroll-dot": "scroll-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
