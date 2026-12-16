import { getProjects } from "@content/fetchers";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { EmptyState } from "@/components/shared/EmptyState";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** Featured projects lead; the rest follow, all from Sanity. */
export async function ProjectsSection() {
  const projects = await getProjects();
  const ordered = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
  ];

  return (
    <section
      id="projects"
      className="container-page scroll-mt-24 space-y-12 pt-24"
    >
      <SectionHeading index="01" label="Selected work" title="Projects" />
      {ordered.length ? (
        <ProjectGrid projects={ordered} highlightFirst />
      ) : (
        <EmptyState
          title="Projects are coming soon"
          description="No projects have been published yet. Add one in Sanity Studio and it will appear here."
        />
      )}
    </section>
  );
}
