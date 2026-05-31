import { BookOpen, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { education } from "@/content/site";

/**
 * Education — a small two-up grid of glass cards.
 * Reverse-chronological list pulled straight from `education` in
 * @/content/site. The first (most recent) entry leads with a graduation-cap
 * icon; subsequent entries use an open-book icon for subtle variety.
 *
 * Server Component: entrance motion comes from <Reveal>, hover from CSS only.
 */
export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="cat education.md"
          title="Education"
          kicker="Learning on the job and off it."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {education.map((item, i) => {
            const Icon = i === 0 ? GraduationCap : BookOpen;
            return (
              <Reveal as="li" key={item.institution} delay={i * 0.05}>
                <article className="glass-card flex h-full flex-col p-6">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent"
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>

                  <h3 className="mt-4 font-display text-lg leading-snug text-text">
                    {item.institution}
                  </h3>

                  <dl className="mt-1.5">
                    <dt className="sr-only">Qualification</dt>
                    <dd className="text-sm font-medium text-accent">
                      {item.qualification}
                    </dd>

                    <dt className="sr-only">Dates</dt>
                    <dd className="mt-1 font-mono text-xs text-faint">
                      {item.dates}
                    </dd>
                  </dl>

                  {item.detail && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
