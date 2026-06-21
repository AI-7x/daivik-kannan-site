import { projects, type Project } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {tags.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <article
      data-reveal
      className="group card-hover cursor-pointer rounded-2xl border border-line/10 p-2 hover:border-accent/30 sm:col-span-2"
    >
      <div className="overflow-hidden rounded-xl">
        <div className="media zoom aspect-[16/7] w-full" />
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow text-accent">★ Flagship build · {p.meta}</p>
          {p.status && (
            <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
              {p.status}
            </span>
          )}
        </div>
        <h3 className="mt-3 font-sans text-3xl font-medium tracking-tight">
          {p.title} <span className="text-muted">— {p.sub}</span>
        </h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{p.description}</p>
        {p.facts && (
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line/10 pt-5 sm:grid-cols-4">
            {p.facts.map(([value, label]) => (
              <div key={label}>
                <p className="font-mono text-base text-ink">{value}</p>
                <p className="mt-0.5 text-xs text-faint">{label}</p>
              </div>
            ))}
          </div>
        )}
        <div className="mt-6 flex items-center justify-between gap-4">
          <Tags tags={p.tags} />
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent">
            View project{" "}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function StandardCard({ p, delay }: { p: Project; delay: number }) {
  return (
    <article
      data-reveal
      style={{ transitionDelay: `${delay}s` }}
      className="group card-hover flex cursor-pointer flex-col rounded-2xl border border-line/10 p-6 hover:border-accent/30"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">{p.meta}</p>
        {p.status && (
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
            {p.status}
          </span>
        )}
      </div>
      <h3 className="mt-3 font-sans text-xl font-medium tracking-tight transition-colors group-hover:text-accent">
        {p.title}
      </h3>
      <p className="mt-0.5 text-sm text-faint">{p.sub}</p>
      <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
      <div className="mt-5 flex items-end justify-between gap-4">
        <Tags tags={p.tags} />
        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
          View{" "}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line/10 py-20 sm:py-28">
      <div className="wrap">
        <div className="mb-12 flex items-end justify-between gap-6" data-reveal>
          <div>
            <Eyebrow n="03" label="Projects" />
            <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight sm:text-4xl">
              Things I&apos;ve built
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted sm:block">
            Shipped products, AI agents and award-winning ventures.
          </p>
        </div>

        <div data-projects className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {projects.map((p, i) =>
            p.featured ? (
              <FeaturedCard key={p.title} p={p} />
            ) : (
              <StandardCard key={p.title} p={p} delay={i * 0.04} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
