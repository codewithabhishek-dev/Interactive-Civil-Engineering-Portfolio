import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getProjectSlugs,
  getProjects,
} from "@content/fetchers";
import { ProjectModelViewer } from "@/components/3d/ProjectModelViewer";
import { ProjectFacts } from "@/components/projects/ProjectFacts";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { BulletList } from "@/components/shared/BulletList";
import { RichText } from "@/components/shared/RichText";
import { SanityImage } from "@/components/shared/SanityImage";
import { projectStatusLabels } from "@/lib/format";
import { sameOriginFileUrl } from "@/lib/sanity-files";
import { buildMetadata } from "@/lib/metadata";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return buildMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);
  if (!project) notFound();

  const related = allProjects
    .filter(
      (item) =>
        item.category.slug === project.category.slug &&
        item._id !== project._id,
    )
    .slice(0, 3);
  const model =
    project.model?.enabled && project.model.fileUrl ? project.model : null;

  const summary = [
    { label: "Category", value: project.category.name },
    { label: "Location", value: project.location },
    { label: "Completed", value: project.completionYear },
    { label: "Status", value: projectStatusLabels[project.status] },
  ].filter((item) => item.value);

  return (
    <article>
      <header className="border-border border-b pt-28 pb-10 sm:pt-36 sm:pb-12">
        <div className="container-page flex flex-col items-center space-y-8 text-center">
          <Link
            href="/#projects"
            className="section-label hover:text-accent inline-flex items-center gap-2"
          >
            <ArrowLeft className="size-3.5" aria-hidden /> All projects
          </Link>
          <h1 className="text-display max-w-4xl text-balance break-words">
            {project.title}
          </h1>
          <p className="text-lead text-muted-foreground mx-auto max-w-2xl">
            {project.shortDescription}
          </p>
          <dl className="border-border grid w-full max-w-3xl grid-cols-2 gap-6 border-t pt-6 md:grid-cols-4">
            {summary.map((item) => (
              <div key={item.label}>
                <dt className="section-label">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page space-y-20 py-12 sm:py-16">
        <div className="bg-muted relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/9]">
          <SanityImage
            image={project.coverImage}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </div>

        {project.fullDescription?.length ? (
          <ProjectSection label="Overview" title="About the project">
            <RichText value={project.fullDescription} />
          </ProjectSection>
        ) : null}

        {model ? (
          <ProjectSection label="Interactive" title="3D model" wide>
            <ProjectModelViewer
              modelUrl={sameOriginFileUrl(model.fileUrl!)}
              title={`${project.title} — 3D Viewer`}
              autoRotate={model.autoRotate}
              description={model.description}
              capabilityNotes={model.capabilityNotes}
              fallback={
                <div className="bg-muted relative h-48 w-full max-w-sm">
                  <SanityImage
                    image={model.previewImage ?? project.coverImage}
                    width={800}
                    sizes="24rem"
                  />
                </div>
              }
            />
          </ProjectSection>
        ) : null}

        {project.gallery?.length ? (
          <ProjectSection label="Photography" title="Gallery" wide>
            <ProjectGallery images={project.gallery} />
          </ProjectSection>
        ) : null}

        <ProjectSection label="Technical" title="Specifications">
          <ProjectFacts project={project} />
          {project.toolsUsed?.length ? (
            <div className="mt-8 space-y-3">
              <h3 className="section-label">Technologies used</h3>
              <ul className="flex flex-wrap gap-2">
                {project.toolsUsed.map((tool) => (
                  <li
                    key={tool}
                    className="border-border bg-card rounded-full border px-3.5 py-1.5 text-sm"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </ProjectSection>

        {project.responsibilities?.length ? (
          <ProjectSection label="Role" title="Responsibilities">
            <BulletList items={project.responsibilities} />
          </ProjectSection>
        ) : null}

        {project.designChallenges?.length ||
        project.engineeringSolutions?.length ? (
          <ProjectSection label="Engineering" title="Challenges & solutions">
            <div className="grid gap-10 md:grid-cols-2">
              {project.designChallenges?.length ? (
                <div className="space-y-4">
                  <h3 className="section-label">Design challenges</h3>
                  <BulletList items={project.designChallenges} />
                </div>
              ) : null}
              {project.engineeringSolutions?.length ? (
                <div className="space-y-4">
                  <h3 className="section-label">Engineering solutions</h3>
                  <BulletList items={project.engineeringSolutions} />
                </div>
              ) : null}
            </div>
          </ProjectSection>
        ) : null}

        {related.length ? (
          <ProjectSection label="Continue" title="Related projects" wide>
            <ProjectGrid projects={related} />
          </ProjectSection>
        ) : null}
      </div>
    </article>
  );
}
