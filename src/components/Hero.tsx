"use client";

import { useEffect, useRef } from "react";
import { profile, stats } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/hooks";

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const rotateRef = useRef<HTMLSpanElement>(null);
  const words = profile.headlineWords;

  // Rotating headline word
  useEffect(() => {
    if (reduced) return;
    const el = rotateRef.current;
    if (!el || words.length < 2) return;
    let i = 0;
    const id = window.setInterval(() => {
      el.classList.add("out");
      window.setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove("out");
      }, 430);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduced, words]);

  return (
    <section className="wrap pt-16 pb-16 sm:pt-24 sm:pb-24">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr] lg:items-end lg:gap-16">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-panel/60 px-3 py-1.5 text-xs font-medium text-muted"
            data-reveal
          >
            <span className="dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.openLine}
          </span>

          <p
            className="mt-6 font-mono text-sm text-accent"
            data-reveal
            style={{ transitionDelay: ".1s" }}
          >
            {profile.kicker}
          </p>

          <h1
            className="mt-4 font-sans text-[clamp(3rem,8.5vw,6.25rem)] font-medium leading-[0.92] tracking-[-0.03em]"
            data-reveal
            style={{ transitionDelay: ".16s" }}
          >
            Building
            <br />
            things that
            <br />
            actually{" "}
            <span
              ref={rotateRef}
              className="font-serif italic font-normal text-accent"
              data-rotate
            >
              {words[0]}
            </span>
          </h1>

          <p
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            data-reveal
            style={{ transitionDelay: ".3s" }}
          >
            {profile.intro}
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
            data-reveal
            style={{ transitionDelay: ".42s" }}
          >
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold"
            >
              View selected work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              href="#contact"
              className="link-u inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <div data-reveal style={{ transitionDelay: ".52s" }} className="lg:pb-2">
          <div className="overflow-hidden rounded-xl border border-line/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait.jpg"
              alt="Daivik Kannan"
              width={918}
              height={1258}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Inline stat strip */}
      <div
        className="mt-16 grid grid-cols-2 gap-y-8 border-t border-line/10 pt-8 sm:grid-cols-4"
        data-reveal
      >
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-serif text-3xl text-ink">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex justify-center" data-reveal>
        <a
          href="#about"
          className="nudge inline-flex flex-col items-center gap-1 text-faint hover:text-accent"
          aria-label="Scroll to About"
        >
          <span className="eyebrow">Scroll</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </a>
      </div>
    </section>
  );
}
