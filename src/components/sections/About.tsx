import { about } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

export default function About() {
  return (
    <section id="about" className="border-t border-line/10 py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n="01" label="About" />
          <p className="mt-3 text-sm text-faint">{about.note}</p>
        </div>
        <div className="max-w-2xl space-y-6" data-reveal>
          <p className="text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
            {about.lead}
          </p>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {about.focus.map((f) => (
              <span key={f} className="text-sm text-muted">
                — {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
