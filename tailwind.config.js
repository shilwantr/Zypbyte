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
        paper: "#ECEEF1",
        surface: "#F8F9FB",
        well: "#DCE0E6",
        screen: "#DFE3E9",
        tick: "#C5CBD4",
        ink: "#2D3138",
        inkMuted: "#6B7280",
        copper: "#C4653E",
        chassis: {
          top: "#2E323A",
          bottom: "#21242B",
          oled: "#16181D",
        },
      },
      boxShadow: {
        "hw-panel":
          "inset 0 1.5px 0 rgba(255,255,255,0.96), inset 0 -1px 0 rgba(45,49,56,0.04), 0 2px 6px rgba(30,36,48,0.05), 0 16px 36px -10px rgba(30,36,48,0.11)",
        "hw-panel-hover":
          "inset 0 1.5px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(45,49,56,0.05), 0 6px 14px rgba(30,36,48,0.06), 0 22px 44px -12px rgba(30,36,48,0.14)",
        "hw-well":
          "inset 0 2px 5px rgba(30,36,48,0.13), inset 0 1px 2px rgba(30,36,48,0.08), 0 1px 0 rgba(255,255,255,0.9)",
        "hw-thumb":
          "inset 0 1.5px 0 rgba(255,255,255,1), 0 2px 5px rgba(30,36,48,0.16), 0 1px 2px rgba(30,36,48,0.10)",
        "hw-knob":
          "inset 0 2px 4px rgba(255,255,255,0.95), 0 8px 18px -2px rgba(30,36,48,0.22), 0 3px 6px rgba(30,36,48,0.14)",
      },
    },
  },
  plugins: [],
};
