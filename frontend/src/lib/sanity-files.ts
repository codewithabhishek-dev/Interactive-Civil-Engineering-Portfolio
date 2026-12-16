/** Same-origin path that next.config.ts rewrites to the Sanity file CDN. */
export const SANITY_FILES_PATH = "/sanity-files";

const SANITY_FILES_URL = /^https:\/\/cdn\.sanity\.io\/files\/[^/]+\/[^/]+\//;

/**
 * Browsers cannot fetch files straight from cdn.sanity.io (no CORS headers), so
 * route them through this site. Non-Sanity URLs are returned unchanged.
 */
export function sameOriginFileUrl(url: string): string {
  return url.replace(SANITY_FILES_URL, `${SANITY_FILES_PATH}/`);
}

/** Adds Sanity's `dl` parameter so the PDF downloads with a descriptive filename. */
export function resumeDownloadUrl(url: string, personName?: string): string {
  const base = (personName ?? "Resume").trim().replace(/\s+/g, "-");
  const filename = personName ? `${base}-Resume.pdf` : "Resume.pdf";
  return `${url}?dl=${encodeURIComponent(filename)}`;
}
