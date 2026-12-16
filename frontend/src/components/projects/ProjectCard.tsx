import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCard as ProjectCardData } from "@content/types";
import { SanityImage } from "@/components/shared/SanityImage";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectCardData;
  /** Larger media and type for the lead project in a list. */
  featured?: boolean;
  priority?: boolean;
}

export function ProjectCard({ project, featured, priority }: ProjectCardProps) {
  const meta = [
    project.category.name,
    project.location,
    project.completionYear,
  ].filter(Boolean);

  return (
    <article className="group glass glass-lift relative rounded-3xl p-3">
      <Link
        href={`/projects/${project.slug}`}
        className="focus-visible:ring-ring block rounded-2xl outline-none focus-visible:ring-2"
      >
        <div
          className={cn(
            "bg-muted relative overflow-hidden rounded-2xl",
            featured ? "aspect-[16/10]" : "aspect-[4/3]",
          )}
        >
          <SanityImage
            image={project.thumbnail ?? project.coverImage}
            sizes={
              featured
                ? "(min-width: 1024px) 66vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            width={featured ? 1600 : 900}
            priority={priority}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 px-2 pb-2">
          <div className="space-y-2">
            <p className="section-label leading-relaxed">
              {meta.join("  ·  ")}
            </p>
            <h3
              className={cn(
                "leading-tight",
                featured ? "text-title" : "text-xl sm:text-2xl",
              )}
            >
              {project.title}
            </h3>
            <p className="text-muted-foreground line-clamp-2 max-w-xl text-sm leading-relaxed">
              {project.shortDescription}
            </p>
          </div>
          <ArrowUpRight
            aria-hidden
            className="text-muted-foreground group-hover:text-accent mt-1 size-5 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </Link>
    </article>
  );
}
