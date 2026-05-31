import { ArrowUp, Mail, Github, Linkedin, Instagram, type LucideIcon } from "lucide-react";
import { profile, socials } from "@/content/site";

/**
 * Site footer — a quiet, terminal-flavoured close to the page.
 *
 * Left:  a shell "exit" line + a copyright line (kept visible in print).
 * Right: a "Back to top" link and the socials as compact icon buttons.
 *
 * Server Component: no client hooks. The year is computed at build time from
 * the JS Date — fine for a static export, and it keeps the markup trivial.
 */

const ICONS: Record<string, LucideIcon> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line/10 py-10">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left — shell exit + copyright */}
          <div>
            <p className="font-mono text-xs text-faint" aria-hidden="true">
              {profile.shellUser}
              <span className="text-accent">:</span>~
              <span className="text-accent">$</span> exit
            </p>
            <p className="mt-2 text-sm text-muted">
              © {year} {profile.name}. Built with Next.js &amp; Tailwind.
            </p>
          </div>

          {/* Right — back to top + social icons */}
          <div className="flex items-center gap-5">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
            >
              <ArrowUp size={16} aria-hidden="true" />
              Back to top
            </a>

            <ul className="flex items-center gap-2">
              {socials.map((s) => {
                const Icon = ICONS[s.icon];
                const external = s.icon !== "mail";
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-line/[0.04] text-muted backdrop-blur transition-all hover:border-accent/40 hover:text-accent"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
