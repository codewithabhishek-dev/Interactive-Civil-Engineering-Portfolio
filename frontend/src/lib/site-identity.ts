import { getProfile, getSiteSettings } from "@content/fetchers";
import type { Profile, SiteSettings } from "@content/types";

export interface SocialLinkItem {
  label: string;
  url: string;
}

export interface SiteIdentity {
  profile: Profile | null;
  settings: SiteSettings | null;
  name: string;
  tagline?: string;
  socialLinks: SocialLinkItem[];
}

export function getSocialLinks(profile: Profile | null): SocialLinkItem[] {
  if (!profile) return [];
  const links: SocialLinkItem[] = [
    { label: "LinkedIn", url: profile.linkedinUrl ?? "" },
    { label: "Facebook", url: profile.facebookUrl ?? "" },
    { label: "Instagram", url: profile.instagramUrl ?? "" },
    ...(profile.otherSocialLinks ?? []).map((link) => ({
      label: link.platform,
      url: link.url,
    })),
  ];
  return links.filter((link) => link.url);
}

/** Shared by layout, footer and metadata. Fetches are cached by Next, so repeat calls are cheap. */
export async function getSiteIdentity(): Promise<SiteIdentity> {
  const [profile, settings] = await Promise.all([
    getProfile(),
    getSiteSettings(),
  ]);
  return {
    profile,
    settings,
    name:
      settings?.siteName ?? profile?.fullName ?? "Civil Engineering Portfolio",
    tagline: settings?.tagline ?? profile?.professionalTitle,
    socialLinks: getSocialLinks(profile),
  };
}
