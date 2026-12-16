import { getEducation, getExperience } from "@content/fetchers";
import { EmptyState } from "@/components/shared/EmptyState";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EducationTimeline, ExperienceTimeline } from "./ExperienceTimeline";

export async function ExperienceSection() {
  const [experience, education] = await Promise.all([
    getExperience(),
    getEducation(),
  ]);
  return (
    <section
      id="experience"
      className="container-page scroll-mt-24 space-y-16 pt-24"
    >
      <div className="space-y-8">
        <SectionHeading
          index="04"
          label="Career"
          title="Professional experience"
        />
        {experience.length ? (
          <ExperienceTimeline experience={experience} />
        ) : (
          <EmptyState title="No experience published yet" />
        )}
      </div>
      {education.length ? (
        <div className="space-y-8">
          <SectionHeading index="05" label="Studies" title="Education" />
          <EducationTimeline education={education} />
        </div>
      ) : null}
    </section>
  );
}
