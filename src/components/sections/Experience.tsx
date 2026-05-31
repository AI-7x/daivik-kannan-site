import ExperienceCard from "@/components/cards/ExperienceCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { experiences, ecosystem } from "@/content/site";

/**
 * Experience — a reverse-chronological vertical timeline.
 *
 * Each role is a glass card sitting to the right of a hairline rail (sm+),
 * with a small accent dot marking its place on the line. On mobile the rail
 * and dots collapse away to a clean stacked list. Server Component throughout;
 * the per-card fade-in is delegated to <Reveal>.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="git log --author=dai"
          title="Experience"
          kicker="The roles and ventures I'm building right now."
        />

        {/* Timeline: the rail is the list's left border on sm+ screens. */}
        <ol className="mt-12 space-y-6 sm:ml-2 sm:border-l sm:border-line/10 sm:pl-8">
          {experiences.map((item, index) => (
            <li key={`${item.company}-${item.role}`} className="relative">
              {/* Dot sitting on the rail (sm+ only) */}
              <span
                className="absolute -left-[calc(2rem+1px)] top-7 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-bg sm:block"
                aria-hidden="true"
              />
              <Reveal delay={index * 0.05}>
                <ExperienceCard item={item} index={index} />
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Startup ecosystem & community — shorter gap-year roles, compact grid */}
        <Reveal>
          <h3 className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-faint">
            // startup ecosystem &amp; community
          </h3>
        </Reveal>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.map((r, i) => (
            <Reveal as="li" key={`${r.org}-${r.role}`} delay={i * 0.05}>
              <div className="glass-card h-full p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-base text-text">{r.role}</h4>
                  <span className="shrink-0 font-mono text-[11px] text-faint">
                    {r.dates}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-accent">{r.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.blurb}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
