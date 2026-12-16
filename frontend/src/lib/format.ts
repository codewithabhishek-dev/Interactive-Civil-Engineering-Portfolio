import type { ProjectStatus } from "@content/types";

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
});

export function formatMonthYear(date: string | undefined): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : monthYear.format(parsed);
}

export function formatDateRange(
  start: string | undefined,
  end: string | undefined,
  current: boolean,
): string {
  const from = formatMonthYear(start);
  const to = current ? "Present" : formatMonthYear(end);
  return [from, to].filter(Boolean).join(" — ");
}

export function formatYearRange(
  start: number | undefined,
  end: number | undefined,
  current: boolean,
): string {
  const to = current ? "Present" : end;
  return [start, to].filter(Boolean).join(" — ");
}

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
};

export function formatArea(
  area: { value?: number; unit?: "sqm" | "sqft" } | undefined,
): string | null {
  if (!area?.value) return null;
  return `${area.value.toLocaleString("en")} ${area.unit === "sqft" ? "sq ft" : "m²"}`;
}
