const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export const sanityEnvironment = {
  projectId: projectId ?? "i6icknow",
  dataset: dataset ?? "engineering-db",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-12-16",
  isConfigured: Boolean(projectId && dataset),
};
