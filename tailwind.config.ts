import type { Config } from "tailwindcss";

const sans = ["var(--font-wix-madefor-text)", "Avenir Next", "Avenir", "system-ui", "sans-serif"];

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", sm: "1.5rem" }, screens: { "2xl": "1440px" } },
    extend: {
      colors: {
        canvas: "rgb(var(--site-canvas) / <alpha-value>)",
        navy: "rgb(var(--site-navy) / <alpha-value>)",
        ink: "rgb(var(--site-ink) / <alpha-value>)",
        tint: "rgb(var(--site-tint) / <alpha-value>)",
        panel: "rgb(var(--site-panel) / <alpha-value>)",
        wash: "rgb(var(--site-wash) / <alpha-value>)",
        action: "rgb(var(--site-action) / <alpha-value>)",
        accent: "rgb(var(--site-accent) / <alpha-value>)",
        copy: "rgb(var(--site-copy) / <alpha-value>)",
        muted: "rgb(var(--site-muted) / <alpha-value>)",
        line: "rgb(var(--site-line) / <alpha-value>)",
        control: "rgb(var(--site-control) / <alpha-value>)"
      },
      fontFamily: { sans, heading: sans, serif: sans, mono: sans },
      keyframes: { "area-menu-in": { from: { opacity: "0", transform: "translateY(-4px)" }, to: { opacity: "1", transform: "translateY(0)" } } },
      animation: { "area-menu-in": "area-menu-in 150ms ease-out" },
      maxWidth: { content: "1440px" }
    }
  },
  plugins: []
};

export default config;

