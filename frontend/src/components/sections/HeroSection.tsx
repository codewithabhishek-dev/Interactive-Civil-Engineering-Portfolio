import { ArrowDown } from "lucide-react";
import type { Profile } from "@content/types";
import { LinkButton } from "@/components/shared/LinkButton";
import { Reveal } from "@/components/shared/Reveal";
import { SanityImage } from "@/components/shared/SanityImage";
import { getSocialLinks } from "@/lib/site-identity";
import { HeroSpark } from "./HeroSpark";

/** The last word of a multi-word name takes the accent colour; a single word stays plain. */
function HeroName({ name }: { name: string }) {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) return <>{name}</>;
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <span className="text-accent">{last}</span>
    </>
  );
}

export function HeroSection({
  profile,
  siteName,
}: {
  profile: Profile | null;
  siteName: string;
}) {
  const name = profile?.fullName ?? siteName;
  const title = [profile?.professionalTitle, profile?.designation]
    .filter(Boolean)
    .join("  ·  ");
  const socialLinks = getSocialLinks(profile);

  return (
    <section
      id="home"
      className="blueprint-grid border-border relative overflow-hidden border-b"
    >
      <div className="from-background to-background/40 pointer-events-none absolute inset-0 bg-gradient-to-b via-transparent" />
      <HeroSpark initial={name.trim().charAt(0)} />

      <div className="container-page relative grid min-h-svh items-center gap-12 pt-28 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-32 lg:pb-20">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-7 text-center lg:col-span-7 lg:mx-0 lg:items-start lg:text-left">
          {title ? (
            <Reveal>
              <p className="glass text-muted-foreground inline-flex rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase backdrop-blur">
                {title}
              </p>
            </Reveal>
          ) : null}

          <Reveal delay={0.08}>
            <h1 className="text-display text-balance break-words">
              <HeroName name={name} />
            </h1>
          </Reveal>

          {profile?.shortIntroduction ? (
            <Reveal delay={0.16}>
              <p className="text-lead text-muted-foreground max-w-md">
                {profile.shortIntroduction}
              </p>
            </Reveal>
          ) : null}

          <Reveal
            delay={0.24}
            className="flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <LinkButton href="/#projects">
              Explore projects <ArrowDown aria-hidden />
            </LinkButton>
            <LinkButton href="/#contact" variant="outline">
              Get in touch
            </LinkButton>
          </Reveal>

          {socialLinks.length ? (
            <Reveal delay={0.3}>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm lg:justify-start">
                {socialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-accent underline-offset-4 transition-colors hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {profile?.location || profile?.yearsOfExperience ? (
            <Reveal delay={0.36} className="w-full">
              <dl className="border-border grid w-full grid-cols-2 gap-6 border-t pt-6 text-left">
                {profile.location ? (
                  <div>
                    <dt className="section-label">Based in</dt>
                    <dd className="mt-1.5 font-medium">{profile.location}</dd>
                  </div>
                ) : null}
                {profile.yearsOfExperience ? (
                  <div>
                    <dt className="section-label">Experience</dt>
                    <dd className="mt-1.5 font-medium">
                      {profile.yearsOfExperience} years
                    </dd>
                  </div>
                ) : null}
              </dl>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.2} variant="image" className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl sm:max-w-sm lg:max-w-md">
            <SanityImage
              image={profile?.photo}
              priority
              width={1200}
              sizes="(min-width: 1024px) 36vw, 80vw"
              fallbackLabel="Portrait photograph not yet uploaded"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
