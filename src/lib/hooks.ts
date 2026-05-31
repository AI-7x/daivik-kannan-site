"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns true when the user has asked the OS to reduce motion.
 * Every animation in the site checks this and falls back to a static state.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

/**
 * Fast, skippable typewriter for the hero line.
 * - Respects reduced-motion: shows the full text instantly.
 * - `skip()` jumps straight to the end (wired to click/keypress in Hero).
 * - The full text is always available to screen readers (see Hero markup).
 */
export function useTypewriter(
  fullText: string,
  opts: { speedMs?: number; startDelayMs?: number; enabled?: boolean } = {}
) {
  const { speedMs = 34, startDelayMs = 350, enabled = true } = opts;
  const [text, setText] = useState(enabled ? "" : fullText);
  const [done, setDone] = useState(!enabled);
  const frame = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!enabled) {
      setText(fullText);
      setDone(true);
      return;
    }

    let i = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      i += 1;
      setText(fullText.slice(0, i));
      if (i >= fullText.length) {
        setDone(true);
        return;
      }
      frame.current = setTimeout(tick, speedMs);
    };

    frame.current = setTimeout(tick, startDelayMs);
    return () => {
      cancelled = true;
      if (frame.current) clearTimeout(frame.current);
    };
  }, [fullText, speedMs, startDelayMs, enabled]);

  const skip = () => {
    if (frame.current) clearTimeout(frame.current);
    setText(fullText);
    setDone(true);
  };

  return { text, done, skip };
}

/**
 * Scroll-spy: returns the id of the section currently in view.
 * Powers the active-link highlight in the navbar.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
