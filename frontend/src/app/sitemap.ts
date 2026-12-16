import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@content/fetchers";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getProjectSlugs();
  return [
    { url: absoluteUrl("/") },
    ...slugs.map((slug) => ({ url: absoluteUrl(`/projects/${slug}`) })),
  ];
}
