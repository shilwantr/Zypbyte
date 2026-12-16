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
        paper: "#ECE7DD",
        surface: "#F6F3EC",
        well: "#DFD9CC",
        bevel: "#CEC6B6",
        ink: "#1C1B18",
        inkMuted: "#57534E",
        chassis: {
          top: "#2B2B30",
          bottom: "#1B1B1F",
          oled: "#111114",
        },
        enamel: {
          amber: "#EAB308",
          amberDeep: "#B47B04",
          sky: "#0EA5E9",
          skyDeep: "#0369A1",
          emerald: "#10B981",
          crimson: "#DC2626",
        },
      },
      boxShadow: {
        "skeuo-sm":
          "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(28,27,24,0.08), 0 1px 2px rgba(28,27,24,0.08), 0 4px 10px -2px rgba(28,27,24,0.10)",
        "skeuo-md":
          "inset 0 1px 0 rgba(255,255,255,0.92), inset 0 -1px 0 rgba(28,27,24,0.08), 0 2px 4px rgba(28,27,24,0.08), 0 10px 24px -6px rgba(28,27,24,0.14)",
        "skeuo-lg":
          "inset 0 1.5px 0 rgba(255,255,255,0.95), inset 0 -2px 0 rgba(28,27,24,0.09), 0 4px 8px rgba(28,27,24,0.09), 0 20px 40px -12px rgba(28,27,24,0.18)",
        "skeuo-well":
          "inset 0 2px 6px rgba(28,27,24,0.16), inset 0 1px 2px rgba(28,27,24,0.10), 0 1px 0 rgba(255,255,255,0.75)",
        "skeuo-dark":
          "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -2px 0 rgba(0,0,0,0.45), 0 14px 32px -8px rgba(0,0,0,0.42)",
      },
    },
  },
  plugins: [],
};
