/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        comic: ['"Patrick Hand"', "cursive"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        paper: "#FAF9F6",
        ink: "#18181B",
        inkMuted: "#52525B",
        water: {
          deep: "#0369A1",
          base: "#0284C7",
          bright: "#38BDF8",
        },
      },
      boxShadow: {
        comic: "4px 4px 0px #18181B",
        "comic-sm": "2px 2px 0px #18181B",
        "comic-lg": "7px 7px 0px #18181B",
      },
    },
  },
  plugins: [],
};
