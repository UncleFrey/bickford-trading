import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        void: "#0B0C0E",       // primary background — near-black, cold steel undertone
        steel: "#1C2024",      // panel / card background
        steelLight: "#262B30", // hover / raised panel
        hydraulic: "#D62828",  // brand red — pressure / warning line
        hydraulicDark: "#A11F1F",
        pressure: "#F4A100",   // gauge amber — sparing use, alerts & highlights
        silver: "#C8CDD3",     // metallic text / icon tone
        offwhite: "#EDEDEA",   // body copy on dark
        line: "#33393F",       // hairline dividers / schematic strokes
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "grid-schematic":
          "linear-gradient(rgba(200,205,211,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(200,205,211,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        flow: {
          "0%": { strokeDashoffset: "200" },
          "100%": { strokeDashoffset: "0" },
        },
        gaugePulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flow: "flow 3s linear infinite",
        gaugePulse: "gaugePulse 2s ease-in-out infinite",
        riseIn: "riseIn 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
} satisfies Config;
