import { ChevronRight, MapPin } from "lucide-react";
import type { Experience } from "@/content/site";

/**
 * A single role in the Experience timeline.
 *
 * Server Component — no client JS. Entrance animation is handled by the
 * parent (wrapping each card in <Reveal>); hover is pure CSS via .glass-card.
 *
 * Layout:
 *   • Header row (flex-wrap): role + company on the left, dates on the right.
 *   • Optional location, then optional summary.
 *   • Achievement bullets with a small accent chevron marker.
 *   • Optional tags as glass pills.
 */
export default function ExperienceCard({
  item,
  index,
}: {
  item: Experience;
  index: number;
}) {
  return (
    <article className="glass-card p-6 sm:p-7">
      {/* Header: role + company / dates */}
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-lg font-semibold tracking-tight text-text sm:text-xl">
          {item.role}
          <span className="px-2 text-faint" aria-hidden="true">
            ·
          </span>
          <span className="font-medium text-accent">{item.company}</span>
        </h3>
        <p className="shrink-0 font-mono text-xs text-faint">{item.dates}</p>
      </header>

      {/* Location */}
      {item.location && (
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} className="text-faint" aria-hidden="true" />
          {item.location}
        </p>
      )}

      {/* Summary */}
      {item.summary && (
        <p className="mt-3 text-muted">{item.summary}</p>
      )}

      {/* Achievement bullets */}
      <ul className="mt-4 space-y-2">
        {item.points.map((point, i) => (
          <li key={`${i}-${point.slice(0, 12)}`} className="flex gap-2.5">
            <ChevronRight
              size={16}
              className="mt-1 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="leading-relaxed text-muted">{point}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      {item.tags && item.tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag, i) => (
            <li key={`${tag}-${i}`} className="pill">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
