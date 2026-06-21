"use client";

import { useEffect } from "react";

/**
 * Drives the scroll-reveal effect for the whole page. Section markup (server
 * components) just adds a `data-reveal` attribute; this controller observes
 * every such element and sets `data-shown` once it scrolls into view, which
 * triggers the CSS transition in globals.css.
 *
 * Under reduced-motion it reveals everything immediately (belt-and-braces — the
 * CSS already forces the shown state for that media query).
 */
export default function RevealController() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (els.length === 0) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      els.forEach((el) => el.setAttribute("data-shown", "true"));
      return;
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "true");
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
