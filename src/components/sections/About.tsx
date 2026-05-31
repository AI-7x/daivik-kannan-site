import { Sparkles, Zap, Cpu, Rocket, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { about } from "@/content/site";

/**
 * About — "half corporate operator, half founder".
 *
 * Two-column on desktop: a narrative column (left, wider) sits beside a
 * "currently focused on" status panel (right). Both columns animate in with
 * Reveal. Everything is rendered from `about` in @/content/site — no copy
 * is hardcoded here.
 */

// One icon per focus item, mapped by index (about.focus has 4 entries).
const FOCUS_ICONS: LucideIcon[] = [Sparkles, Zap, Cpu, Rocket];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="cat about.md"
          title="About"
          kicker="Half corporate operator, half founder."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          {/* Narrative */}
          <Reveal delay={0.05}>
            <div className="max-w-xl space-y-5">
              {about.paragraphs.map((paragraph, i) =>
                i === 0 ? (
                  <p
                    key={i}
                    className="text-lg font-medium leading-snug text-text sm:text-xl"
                  >
                    {paragraph}
                  </p>
                ) : (
                  <p key={i} className="leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ),
              )}
            </div>
          </Reveal>

          {/* "Currently focused on" status panel */}
          <Reveal delay={0.15}>
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs uppercase tracking-wider text-faint">
                <span className="text-accent">{"// "}</span>
                currently focused on
              </p>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {about.focus.map((item, i) => {
                  const Icon = FOCUS_ICONS[i % FOCUS_ICONS.length];
                  return (
                    <li key={`${i}-${item}`}>
                      <div className="glass-card flex items-center gap-3 p-4">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent"
                          aria-hidden="true"
                        >
                          <Icon size={18} />
                        </span>
                        <span className="text-sm font-medium leading-snug text-text">
                          {item}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
