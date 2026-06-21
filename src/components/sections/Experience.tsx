import { experiences } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Experience() {
  return (
    <section id="work" className="border-t border-line/10 py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow n="02" label="Experience" />
            <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight">
              Where I work
            </h2>
            <p className="mt-3 text-sm text-faint">
              Engineering, founding and operating — in parallel.
            </p>
          </div>

          <div className="lg:pt-1">
            {experiences.map((w, i) => (
              <div key={`${w.org}-${w.role}`} data-reveal style={{ transitionDelay: `${i * 0.05}s` }}>
                <div
                  className={`grid grid-cols-[1fr_auto] items-baseline gap-4 ${
                    i ? "mt-7 border-t border-line/10 pt-7" : ""
                  }`}
                >
                  <h3 className="font-sans text-xl font-medium tracking-tight">
                    {w.role} <span className="text-muted">— {w.org}</span>
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-faint">
                    {w.dates}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                  {w.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
