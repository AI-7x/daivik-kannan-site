import type { Config } from "tailwindcss";

/**
 * Design tokens live as CSS variables in app/globals.css (the `:root` block).
 * Tailwind reads them here via rgb(var(--x) / <alpha-value>) so utilities like
 * `text-accent`, `bg-accent/10`, `border-accent/40` all work.
 *
 * ── To re-tone the whole site, edit the --*-rgb values in globals.css. ──
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./src/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg-rgb) / <alpha-value>)",
        "bg-soft": "rgb(var(--bg-soft-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        text: "rgb(var(--text-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        faint: "rgb(var(--faint-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        accent2: "rgb(var(--accent2-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
      },
      fontFamily: {
        // Bound to next/font CSS variables set in app/layout.tsx
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem", // 1152px — the shared page gutter
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--accent-rgb) / 0.25), 0 8px 40px -12px rgb(var(--accent-rgb) / 0.35)",
        "glow-soft": "0 10px 50px -20px rgb(var(--accent-rgb) / 0.25)",
        card: "0 1px 0 0 rgb(255 255 255 / 0.04) inset, 0 20px 50px -30px rgb(0 0 0 / 0.9)",
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(120deg, rgb(var(--accent-rgb)) 0%, rgb(var(--accent2-rgb)) 100%)",
        "hero-grid":
          "linear-gradient(rgb(var(--line-rgb) / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line-rgb) / 0.6) 1px, transparent 1px)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%, -3%, 0) scale(1.08)" },
          "100%": { transform: "translate3d(0,0,0) scale(1)" },
        },
      },
      animation: {
        blink: "blink 1.05s steps(1) infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 7s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
