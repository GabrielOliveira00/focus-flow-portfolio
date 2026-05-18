import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        night: "#07111f",
        deep: "#0c1728",
        cloud: "#e9f2ff",
        cyan: "#6ee7ff",
        aqua: "#4ad5ff",
        mint: "#96ffca",
        ember: "#ff9a6c",
        violet: "#938cff"
      },
      boxShadow: {
        hud: "0 30px 80px rgba(2, 10, 22, 0.42)",
        glow: "0 0 0 1px rgba(110, 231, 255, 0.1), 0 0 48px rgba(110, 231, 255, 0.12)"
      },
      letterSpacing: {
        hud: "-0.05em"
      },
      animation: {
        drift: "drift 16s ease-in-out infinite",
        pulseSoft: "pulseSoft 3.2s ease-in-out infinite",
        scan: "scan 8s linear infinite",
        floatSlow: "floatSlow 10s ease-in-out infinite",
        shimmerLine: "shimmerLine 2.8s linear infinite"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -18px, 0) scale(1.03)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" }
        },
        scan: {
          "0%": { transform: "translateY(-130%)" },
          "100%": { transform: "translateY(1800%)" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmerLine: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" }
        }
      }
    }
  },
  plugins: []
};

export default config;
