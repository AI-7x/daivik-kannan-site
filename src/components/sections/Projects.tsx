import ProjectCard from "@/components/cards/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/site";

/**
 * Featured projects grid.
 *
 * Server component. Each card is wrapped in <Reveal> for a staggered
 * scroll-in. The `print-list` class lets the print stylesheet collapse the
 * grid into a single readable column (see globals.css @media print).
 */
export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          command="ls ~/projects"
          title="Featured projects"
          kicker="A mix of shipped tools, working prototypes and award-winning concepts."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 print-list">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.title} delay={i * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
