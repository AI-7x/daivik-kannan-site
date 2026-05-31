"use client";

import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Fixed, full-viewport backdrop sitting behind all content (-z-10).
 * - Two slow-drifting aurora blobs in the accent colours.
 * - A faint perspective grid + radial vignette.
 * - A grain overlay so the gradients never band.
 * Entirely decorative: aria-hidden, and motion stops under reduced-motion.
 */
export default function AnimatedBackground() {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="animated-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg"
    >
      {/* Aurora blob 1 — aqua-mint, top-left */}
      <div
        className={`absolute -left-[10%] -top-[15%] h-[55vh] w-[55vh] rounded-full blur-[110px] ${
          reduced ? "" : "animate-drift"
        }`}
        style={{ background: "rgb(var(--accent-rgb) / 0.16)" }}
      />
      {/* Aurora blob 2 — periwinkle, bottom-right */}
      <div
        className={`absolute -bottom-[20%] -right-[10%] h-[60vh] w-[60vh] rounded-full blur-[120px] ${
          reduced ? "" : "animate-drift"
        }`}
        style={{
          background: "rgb(var(--accent2-rgb) / 0.16)",
          animationDelay: "-7s",
        }}
      />

      {/* Faint grid, fading out toward the edges */}
      <div
        className="absolute inset-0 bg-hero-grid opacity-[0.5]"
        style={{
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 35%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 35%, black 30%, transparent 75%)",
        }}
      />

      {/* Vignette to keep edges grounded in the dark base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 50%, rgb(var(--bg-rgb) / 0.9) 100%)",
        }}
      />
    </div>
  );
}
