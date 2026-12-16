import type { ProjectDetail } from "@content/types";
import { formatArea } from "@/lib/format";

/** Technical specifications: structured fields first, then any custom label/value pairs from Sanity. */
export function ProjectFacts({ project }: { project: ProjectDetail }) {
  const rows: { label: string; value: string }[] = [
    { label: "Project type", value: project.projectType },
    { label: "Building type", value: project.buildingType },
    { label: "Construction type", value: project.constructionType },
    { label: "Structural system", value: project.structuralSystem },
    {
      label: "Floors",
      value: project.floors ? String(project.floors) : undefined,
    },
    { label: "Built-up area", value: formatArea(project.builtUpArea) },
    { label: "Plot area", value: formatArea(project.plotArea) },
    { label: "Materials", value: project.materials?.join(", ") },
    {
      label: "Construction methods",
      value: project.constructionMethods?.join(", "),
    },
    ...(project.specifications ?? []),
  ].filter((row): row is { label: string; value: string } =>
    Boolean(row.value),
  );

  if (!rows.length) return null;

  return (
    <dl className="glass divide-border divide-y rounded-2xl px-5">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6"
        >
          <dt className="section-label pt-1">{row.label}</dt>
          <dd className="sm:col-span-2">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
