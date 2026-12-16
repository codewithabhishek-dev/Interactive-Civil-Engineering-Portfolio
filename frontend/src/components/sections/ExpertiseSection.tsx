import { getExpertise } from "@content/fetchers";
import { EmptyState } from "@/components/shared/EmptyState";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ExpertiseList } from "./ExpertiseList";

export async function ExpertiseSection() {
  const expertise = await getExpertise();
  return (
    <section
      id="expertise"
      className="container-page scroll-mt-24 space-y-8 pt-24"
    >
      <SectionHeading
        index="03"
        label="Capabilities"
        title="Engineering expertise"
      />
      {expertise.length ? (
        <ExpertiseList items={expertise} showDescriptions />
      ) : (
        <EmptyState
          title="Expertise is coming soon"
          description="Add skills in Sanity Studio and they will be grouped by category here."
        />
      )}
    </section>
  );
}
