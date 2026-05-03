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
        aura: {
          deep: "#020b18",
          navy: "#0a1628",
          dark: "#0d2240",
          blue: "#1a4a7a",
          mid: "#1d6fa8",
          cyan: "#0ea5e9",
          teal: "#0d9488",
          green: "#059669",
          mint: "#6ee7b7",
          gold: "#d4af37",
        },
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        heading: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Jost'", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "shimmer": "shimmer 4s linear infinite",
        "liquid": "liquidMove 8s ease-in-out infinite",
        "fade-up": "fadeInUp 0.8s ease forwards",
        "slide-left": "slideInLeft 0.8s ease forwards",
        "zoom-in": "zoomIn 0.6s ease forwards",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-20px) rotate(1deg)" },
          "66%": { transform: "translateY(-10px) rotate(-1deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 30px rgba(14, 165, 233, 0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(14, 165, 233, 0.6), 0 0 100px rgba(14, 165, 233, 0.2)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-60px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        zoomIn: {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        liquidMove: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #0ea5e9 0%, #059669 100%)",
        "gradient-hero": "linear-gradient(135deg, #020b18 0%, #0a1628 40%, #0d2240 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
