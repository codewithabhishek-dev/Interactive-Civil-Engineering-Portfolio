import type { Expertise } from "@content/types";

const UNCATEGORISED = "Other";

export function groupExpertise(items: Expertise[]): [string, Expertise[]][] {
  const groups = new Map<string, Expertise[]>();
  for (const item of items) {
    const key = item.category?.trim() || UNCATEGORISED;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return [...groups.entries()];
}

const proficiencyLabels = {
  familiar: "Familiar",
  proficient: "Proficient",
  expert: "Expert",
} as const;

/** Grouped skills. Proficiency is shown only when the engineer entered it in Sanity. */
export function ExpertiseList({
  items,
  showDescriptions = false,
}: {
  items: Expertise[];
  showDescriptions?: boolean;
}) {
  return (
    <div className="space-y-10">
      {groupExpertise(items).map(([category, skills]) => (
        <div key={category} className="grid gap-5 md:grid-cols-12">
          <h3 className="section-label md:col-span-3">{category}</h3>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 md:col-span-9">
            {skills.map((skill) => (
              <li key={skill._id} className="glass glass-lift rounded-2xl p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-lg font-medium">{skill.name}</span>
                  {skill.proficiency ? (
                    <span className="section-label shrink-0">
                      {proficiencyLabels[skill.proficiency]}
                    </span>
                  ) : null}
                </div>
                {showDescriptions && skill.description ? (
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
