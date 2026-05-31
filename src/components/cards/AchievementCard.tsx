import {
  Award,
  Trophy,
  Medal,
  Rocket,
  Sparkles,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type { Achievement } from "@/content/site";

/**
 * A single achievement, rendered as a glass card.
 *
 * The leading icon is chosen by position so the grid reads as a varied set of
 * trophies/medals rather than one repeated glyph. The cycle keeps working no
 * matter how many achievements live in site.ts.
 */
const ICONS: LucideIcon[] = [
  Award,
  Trophy,
  Medal,
  Rocket,
  Sparkles,
  GraduationCap,
];

export default function AchievementCard({
  item,
  index,
}: {
  item: Achievement;
  index: number;
}) {
  const Icon = ICONS[index % ICONS.length];

  return (
    <article className="glass-card flex h-full flex-col gap-3 p-6">
      {/* Icon tile + optional year, kept on one baseline */}
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
          <Icon size={18} aria-hidden="true" />
        </span>

        {item.year && (
          <time className="font-mono text-xs text-faint">{item.year}</time>
        )}
      </div>

      <h3 className="font-display text-base text-text sm:text-lg">
        {item.title}
      </h3>

      <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
    </article>
  );
}
