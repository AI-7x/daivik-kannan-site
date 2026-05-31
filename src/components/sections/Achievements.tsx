import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import AchievementCard from "@/components/cards/AchievementCard";
import { achievements } from "@/content/site";

/**
 * Achievements — a responsive grid of glass cards, one per milestone.
 * Each card reveals on scroll with a small staggered delay.
 */
export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="cat achievements.md"
          title="Achievements"
          kicker="A few things I'm proud of."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.05}>
              <AchievementCard item={a} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
