import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",
        line: "hsl(var(--line) / <alpha-value>)",
        panel: "hsl(var(--panel) / <alpha-value>)",
        accent: "hsl(var(--accent) / <alpha-value>)",
        charcoal: "hsl(var(--charcoal) / <alpha-value>)",
        gold: "hsl(var(--gold) / <alpha-value>)",
        success: "hsl(var(--success) / <alpha-value>)",
        danger: "hsl(var(--danger) / <alpha-value>)"
      },
      fontFamily: {
        display: [
          "Iowan Old Style",
          "Palatino Linotype",
          "Book Antiqua",
          "Georgia",
          "serif"
        ],
        body: [
          "Avenir Next",
          "Segoe UI",
          "Helvetica Neue",
          "Helvetica",
          "Arial",
          "sans-serif"
        ]
      },
      boxShadow: {
        card: "0 22px 60px rgba(17, 20, 24, 0.08)",
        soft: "0 10px 30px rgba(17, 20, 24, 0.06)",
        glow: "0 0 0 1px rgba(197, 170, 118, 0.2), 0 30px 70px rgba(197, 170, 118, 0.14)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(209, 187, 142, 0.18), transparent 28%), linear-gradient(135deg, rgba(22, 24, 29, 0.97), rgba(38, 39, 44, 0.92))",
        "paper-glow":
          "radial-gradient(circle at top, rgba(214, 192, 155, 0.25), transparent 24%), linear-gradient(180deg, rgba(255,255,255,0.9), rgba(249,246,241,0.96))"
      },
      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(18px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0px)"
          },
          "50%": {
            transform: "translateY(-10px)"
          }
        }
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
