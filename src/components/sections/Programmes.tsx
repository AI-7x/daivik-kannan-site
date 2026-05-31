import { Cpu } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { programmes } from "@/content/site";

/**
 * Programmes & early experience — the STEM / engineering programmes that came
 * before the apprenticeship. Compact glass cards, same language as the rest of
 * the site. Edit the entries in src/content/site.ts (the `programmes` array).
 */
export default function Programmes() {
  return (
    <section id="programmes" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="ls ~/programmes"
          title="Programmes & early experience"
          kicker="The STEM and engineering programmes that came before the apprenticeship."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((r, i) => (
            <Reveal as="li" key={`${r.org}-${r.role}`} delay={i * 0.05}>
              <article className="glass-card h-full p-6">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent"
                  aria-hidden="true"
                >
                  <Cpu size={20} />
                </span>
                <h3 className="mt-4 font-display text-base text-text">{r.role}</h3>
                <p className="mt-0.5 text-sm font-medium text-accent">{r.org}</p>
                <p className="mt-1 font-mono text-xs text-faint">{r.dates}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{r.blurb}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
