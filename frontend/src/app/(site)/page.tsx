import { getProfile } from "@content/fetchers";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { buildMetadata } from "@/lib/metadata";
import { getSiteIdentity } from "@/lib/site-identity";

export async function generateMetadata() {
  const { name, settings, profile } = await getSiteIdentity();
  return buildMetadata({
    title: settings?.seoTitle ?? name,
    description: settings?.seoDescription ?? profile?.shortIntroduction,
    path: "/",
    image: settings?.socialImage ?? profile?.photo,
    siteName: name,
  });
}

export default async function HomePage() {
  const [profile, { name }] = await Promise.all([
    getProfile(),
    getSiteIdentity(),
  ]);

  return (
    <>
      <HeroSection profile={profile} siteName={name} />
      <ProjectsSection />
      <AboutSection profile={profile} />
      <ExpertiseSection />
      <ExperienceSection />
      <ContactSection profile={profile} />
    </>
  );
}
