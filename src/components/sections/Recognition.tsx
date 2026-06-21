import { achievements } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Recognition() {
  return (
    <section className="border-t border-line/10 py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n="05" label="Recognition" />
          <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight">
            Awards &amp; milestones
          </h2>
          <p className="mt-3 text-sm text-faint">
            Selected awards across technology &amp; design.
          </p>
        </div>
        <ul className="divide-y divide-line/10 lg:pt-1">
          {achievements.map((a) => (
            <li
              key={a.title}
              className="flex items-baseline justify-between gap-4 py-4"
            >
              <span className="font-sans text-base text-ink">{a.title}</span>
              <span className="font-mono text-xs tabular-nums text-faint">
                {a.year ? a.year : "—"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
