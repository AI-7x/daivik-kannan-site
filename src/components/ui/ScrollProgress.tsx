"use client";

import { useEffect, useRef } from "react";

/**
 * Thin fixed bar at the very top that fills as the page scrolls.
 * rAF-throttled, passive listener, purely decorative (aria-hidden).
 */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const bar = ref.current;
        if (bar) {
          const docH =
            document.documentElement.scrollHeight - window.innerHeight;
          const sy = window.scrollY || 0;
          bar.style.width = (docH > 0 ? (sy / docH) * 100 : 0) + "%";
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div id="progress" ref={ref} aria-hidden="true" />;
}
