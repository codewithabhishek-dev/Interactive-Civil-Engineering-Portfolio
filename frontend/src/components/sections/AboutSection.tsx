import type { Profile } from "@content/types";
import { BulletList } from "@/components/shared/BulletList";
import { ResumeButton } from "@/components/shared/ResumeButton";
import { RichText } from "@/components/shared/RichText";
import { SanityImage } from "@/components/shared/SanityImage";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function AboutSection({ profile }: { profile: Profile | null }) {
  if (!profile) return null;

  return (
    <section
      id="about"
      className="container-page scroll-mt-24 space-y-12 pt-24"
    >
      <SectionHeading
        index="02"
        label="About"
        title="The engineer behind the work"
      />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="bg-muted relative aspect-[4/5] overflow-hidden rounded-3xl md:col-span-4">
          <SanityImage
            image={profile.photo}
            width={1000}
            sizes="(min-width: 768px) 33vw, 100vw"
            fallbackLabel="Portrait photograph not yet uploaded"
          />
        </div>
        <div className="space-y-8 md:col-span-7 md:col-start-6">
          <p className="text-xl leading-snug font-medium sm:text-2xl lg:text-3xl">
            {profile.shortIntroduction}
          </p>
          <RichText value={profile.biography} />
          {profile.engineeringApproach ? (
            <div className="border-border space-y-3 border-t pt-6">
              <h3 className="section-label">Engineering approach</h3>
              <p className="text-muted-foreground max-w-prose text-lg leading-relaxed whitespace-pre-line">
                {profile.engineeringApproach}
              </p>
            </div>
          ) : null}
          {profile.achievements?.length || profile.certifications?.length ? (
            <div className="border-border grid gap-8 border-t pt-6 sm:grid-cols-2">
              {profile.achievements?.length ? (
                <div className="space-y-3">
                  <h3 className="section-label">Achievements</h3>
                  <BulletList items={profile.achievements} />
                </div>
              ) : null}
              {profile.certifications?.length ? (
                <div className="space-y-3">
                  <h3 className="section-label">Certifications</h3>
                  <BulletList items={profile.certifications} />
                </div>
              ) : null}
            </div>
          ) : null}
          <ResumeButton
            resumeUrl={profile.resumeUrl}
            personName={profile.fullName}
            variant="outline"
          />
        </div>
      </div>
    </section>
  );
}
