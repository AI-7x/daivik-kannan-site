import { Layers, Database, Cpu, Rocket, Users, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import SkillBadge from "@/components/cards/SkillBadge";
import { skillGroups } from "@/content/site";

/**
 * Skills section — renders skillGroups[] from site.ts as a responsive grid of
 * glass-card panels. Each category gets a lucide icon (mapped by index, cycling
 * if there are ever more groups than icons), a thin divider, then a wrapped row
 * of SkillBadge chips. Entrance animation is staggered via <Reveal delay>.
 */
const CATEGORY_ICONS: LucideIcon[] = [Layers, Database, Cpu, Rocket, Users];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="cat skills.json"
          title="Skills"
          kicker="What I actually use to get things done."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = CATEGORY_ICONS[i % CATEGORY_ICONS.length];
            return (
              <Reveal as="li" key={group.category} delay={i * 0.05}>
                <article className="glass-card h-full p-6">
                  <h3 className="flex items-center gap-2.5 font-display text-base text-text">
                    <Icon size={18} className="text-accent" aria-hidden="true" />
                    {group.category}
                  </h3>

                  <div className="my-4 border-t border-line/10" />

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <li key={`${skill}-${si}`}>
                        <SkillBadge label={skill} />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
