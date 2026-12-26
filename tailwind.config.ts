import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#090807",
        coal: "#14110e",
        ember: "#ff4d0a",
        tangerine: "#ff7a1a",
        cream: "#f3e9d2",
        bone: "#fbf5e8",
        char: "#3a1f12",
      },
      fontFamily: {
        display: ["Anton", "Impact", "Haettenschweiler", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["DM Sans Variable", "DM Sans", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "42%": { opacity: "0.82" },
          "46%": { opacity: "1" },
          "71%": { opacity: "0.9" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-fast": "marquee 18s linear infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        flicker: "flicker 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
