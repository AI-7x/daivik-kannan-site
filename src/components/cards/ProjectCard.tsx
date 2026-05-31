import { Code2, CopyPlus, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/content/site";

/**
 * A single project tile.
 *
 * Server component — no client JS. Entrance animation is handled by the
 * <Reveal> wrapper in the Projects section; hover is pure CSS via `glass-card`.
 *
 * Two visual modes:
 *   • normal       — glass card with icon, optional status badge, tech tags + links
 *   • placeholder  — a dashed "template" card (project.placeholder === true) that
 *                    tells the owner to duplicate it in src/content/site.ts
 */
export default function ProjectCard({ project }: { project: Project }) {
  const { title, blurb, description, stack, status, links, placeholder } = project;
  const hasLinks = !!links && links.length > 0;

  return (
    <article
      className={`glass-card flex h-full flex-col p-6 ${
        placeholder
          ? "border border-dashed border-line/20 opacity-80"
          : ""
      }`}
    >
      {/* Top row: icon tile + optional status badge */}
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent"
          aria-hidden="true"
        >
          {placeholder ? <CopyPlus size={20} /> : <Code2 size={20} />}
        </span>

        {status && (
          <span className="pill text-accent">{status}</span>
        )}
      </div>

      {/* Title + one-liner */}
      <h3 className="mt-4 font-display text-lg text-text">{title}</h3>
      <p className="mt-1 font-medium text-text/80">{blurb}</p>

      {/* Description grows to push tags + links to the bottom */}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {description}
      </p>

      {/* Tech stack */}
      {stack.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {stack.map((tech, i) => (
            <li
              key={`${tech}-${i}`}
              className="rounded-md border border-line/10 px-2 py-0.5 font-mono text-xs text-faint"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}

      {/* Placeholder hint — distinguishes the template from real cards */}
      {placeholder && (
        <p className="mt-4 font-mono text-xs text-faint">
          Duplicate this card in src/content/site.ts
        </p>
      )}

      {/* Links */}
      {hasLinks && (
        <ul className="mt-4 flex flex-wrap items-center gap-4">
          {links!.map((link) => {
            const isRepo = link.label.toLowerCase().includes("repo");
            const Icon = isRepo ? Github : ExternalLink;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}
