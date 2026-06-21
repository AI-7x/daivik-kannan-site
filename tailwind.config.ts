import type { Config } from "tailwindcss";

/**
 * Design tokens live as CSS variables in app/globals.css (the `:root` block).
 * Tailwind reads them here via rgb(var(--x) / <alpha-value>) so utilities like
 * `text-accent`, `bg-accent/10`, `border-line/10` all work.
 *
 * ── To re-tone the whole site, edit the token values in globals.css. ──
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)", // near-black canvas
        panel: "rgb(var(--panel) / <alpha-value>)", // raised surface
        ink: "rgb(var(--ink) / <alpha-value>)", // near-white text
        muted: "rgb(var(--muted) / <alpha-value>)", // secondary text
        faint: "rgb(var(--faint) / <alpha-value>)", // tertiary / labels
        line: "rgb(var(--line) / <alpha-value>)", // hairlines (used at low alpha)
        accent: "rgb(var(--accent) / <alpha-value>)", // mint-teal
      },
      fontFamily: {
        // Bound to next/font CSS variables set in app/layout.tsx
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem", // 1152px — the shared page gutter
      },
    },
  },
  plugins: [],
};

export default config;
