import Reveal from "@/components/ui/Reveal";
import { profile } from "@/content/site";

/**
 * The standard heading for every section.
 * Renders a decorative shell prompt — e.g.  daivik@portfolio:~$ cat about.md
 * above a large semantic <h2>. The shell line is aria-hidden so screen readers
 * only hear the real title.
 *
 * Props:
 *   command — the text after the `$` (e.g. "cat about.md")
 *   title   — the visible section heading
 *   kicker  — optional short line under the title
 */
export default function SectionHeading({
  command,
  title,
  kicker,
  align = "left",
}: {
  command: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p
        className={`shell-prompt ${align === "center" ? "justify-center" : ""}`}
        aria-hidden="true"
      >
        <span>
          {profile.shellUser}
          <span className="sigil">:</span>~
          <span className="sigil">$</span>
        </span>
        <span className="text-text/90">{command}</span>
      </p>

      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>

      {kicker && (
        <p
          className={`mt-3 max-w-2xl text-sm text-muted sm:text-base ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {kicker}
        </p>
      )}
    </Reveal>
  );
}
