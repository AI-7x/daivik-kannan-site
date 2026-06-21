import { skillGroups } from "@/content/site";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line/10 py-20 sm:py-28">
      <div className="wrap">
        <div data-reveal>
          <Eyebrow n="04" label="Capabilities" />
          <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight">
            The stack I build with
          </h2>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-3">
          {skillGroups.map((g, i) => (
            <div key={g.category} data-reveal style={{ transitionDelay: `${i * 0.06}s` }}>
              <h3 className="font-sans text-base font-medium tracking-tight">
                {g.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
