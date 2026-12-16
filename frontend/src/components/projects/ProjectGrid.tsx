import type { ProjectCard as ProjectCardData } from "@content/types";
import { Reveal } from "@/components/shared/Reveal";
import { ProjectCard } from "./ProjectCard";

/** First project leads at full width; the rest follow in a responsive grid with a staggered entrance. */
export function ProjectGrid({
  projects,
  highlightFirst = false,
}: {
  projects: ProjectCardData[];
  highlightFirst?: boolean;
}) {
  const [lead, ...rest] = projects;
  const showLead = highlightFirst && lead && projects.length > 2;
  const grid = showLead ? rest : projects;

  return (
    <div className="space-y-12 sm:space-y-14">
      {showLead ? (
        <Reveal variant="image">
          <ProjectCard project={lead} featured priority />
        </Reveal>
      ) : null}
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((project, index) => (
          <Reveal key={project._id} delay={(index % 3) * 0.08}>
            <ProjectCard project={project} priority={!showLead && index < 3} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
