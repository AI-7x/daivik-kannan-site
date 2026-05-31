"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, Github, Linkedin, Instagram, type LucideIcon } from "lucide-react";
import { profile, socials } from "@/content/site";
import { usePrefersReducedMotion, useTypewriter } from "@/lib/hooks";

const ICONS: Record<string, LucideIcon> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  // Typing is fast and disabled entirely under reduced-motion.
  const { text, done, skip } = useTypewriter(profile.typedTagline, {
    enabled: !reduced,
    speedMs: 32,
    startDelayMs: 450,
  });

  return (
    <section
      id="top"
      // Clicking or pressing a key anywhere in the hero finishes the typing.
      onClick={skip}
      onKeyDown={skip}
      className="relative flex min-h-[100svh] items-center pt-24 pb-16"
    >
      <div className="container-page">
        {/* Terminal eyebrow */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="shell-prompt"
        >
          <span>
            {profile.shellUser}
            <span className="sigil">:</span>~<span className="sigil">$</span>
          </span>
          <span className="text-text/90">whoami</span>
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl"
        >
          <span className="accent-gradient-text">{profile.name}</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-4 text-lg font-medium text-text sm:text-xl"
        >
          {profile.role}
        </motion.p>

        {/* Typed positioning line + blinking cursor.
            The full text is always present for screen readers / SEO. */}
        <p className="mt-3 font-mono text-sm text-muted sm:text-base">
          <span className="text-accent">{"> "}</span>
          <span aria-hidden="true">{text}</span>
          <span className="sr-only">{profile.typedTagline}</span>
          {!reduced && !done && <span className="cursor align-middle" aria-hidden="true" />}
          {(reduced || done) && <span className="cursor align-middle" aria-hidden="true" />}
        </p>

        {/* Intro paragraph */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {profile.intro}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="btn-primary">
            View my work
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn-ghost">
            Contact me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.ul
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          {socials.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.icon === "mail" ? undefined : "_blank"}
                  rel={s.icon === "mail" ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{s.label}</span>
                </a>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
