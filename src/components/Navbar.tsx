"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/content/site";
import { useActiveSection, usePrefersReducedMotion } from "@/lib/hooks";

const SECTION_IDS = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const reduced = usePrefersReducedMotion();

  // Add the glass background only once the user scrolls past the hero top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handlePrint = () => window.print();

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line/10 bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="container-page flex h-16 items-center justify-between"
        aria-label="Primary"
      >
        {/* Logo / wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
            <Terminal size={15} aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">
            {profile.handle}
            <span className="text-accent">@</span>portfolio
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${
                  active === link.id
                    ? "text-text"
                    : "text-muted hover:text-text"
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId={reduced ? undefined : "nav-active"}
                    className="absolute inset-0 -z-10 rounded-full bg-line/[0.07] ring-1 ring-line/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button onClick={handlePrint} className="btn-ghost text-sm">
            <Download size={15} aria-hidden="true" />
            Download CV
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line/10 bg-line/[0.04] text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-line/10 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-3 text-base ${
                      active === link.id
                        ? "bg-line/[0.06] text-text"
                        : "text-muted"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <button
                  onClick={() => {
                    setOpen(false);
                    handlePrint();
                  }}
                  className="btn-primary w-full"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
