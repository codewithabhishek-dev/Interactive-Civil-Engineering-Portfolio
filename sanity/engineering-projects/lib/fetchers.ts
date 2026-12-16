import { client } from "./client";
import {
  categoriesQuery,
  educationQuery,
  experienceQuery,
  expertiseQuery,
  featuredProjectsQuery,
  profileQuery,
  projectBySlugQuery,
  projectSlugsQuery,
  projectsQuery,
  siteSettingsQuery,
} from "./queries";
import type {
  Education,
  Experience,
  Expertise,
  Profile,
  ProjectCard,
  ProjectCategory,
  ProjectDetail,
  SiteSettings,
} from "./types";
import { sanityEnvironment } from "../env";

/** Tag revalidation (webhook) is primary; this is the safety net. Local development is never cached. */
const REVALIDATE_SECONDS = process.env.NODE_ENV === "development" ? 0 : 3600;

/**
 * Runs a published-content query. When Sanity is not configured or the request
 * fails, the error is logged on the server and `fallback` is returned so a page
 * can render an empty state instead of crashing.
 */
async function fetchContent<T>(
  query: string,
  fallback: T,
  tag: string,
  params: Record<string, string> = {},
): Promise<T> {
  if (!sanityEnvironment.isConfigured) {
    console.error(
      "[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET are not set.",
    );
    return fallback;
  }

  try {
    const result = await client.fetch<T | null>(query, params, {
      next: { tags: [tag], revalidate: REVALIDATE_SECONDS },
    });
    return result ?? fallback;
  } catch (error) {
    console.error(`[sanity] Failed to fetch "${tag}":`, error);
    return fallback;
  }
}

export const getProfile = () =>
  fetchContent<Profile | null>(profileQuery, null, "profile");

export const getSiteSettings = () =>
  fetchContent<SiteSettings | null>(siteSettingsQuery, null, "siteSettings");

export const getProjects = () =>
  fetchContent<ProjectCard[]>(projectsQuery, [], "project");

export const getFeaturedProjects = () =>
  fetchContent<ProjectCard[]>(featuredProjectsQuery, [], "project");

export const getProjectBySlug = (slug: string) =>
  fetchContent<ProjectDetail | null>(projectBySlugQuery, null, "project", {
    slug,
  });

export const getProjectSlugs = () =>
  fetchContent<string[]>(projectSlugsQuery, [], "project");

export const getCategories = () =>
  fetchContent<ProjectCategory[]>(categoriesQuery, [], "projectCategory");

export const getEducation = () =>
  fetchContent<Education[]>(educationQuery, [], "education");

export const getExperience = () =>
  fetchContent<Experience[]>(experienceQuery, [], "experience");

export const getExpertise = () =>
  fetchContent<Expertise[]>(expertiseQuery, [], "expertise");
