import { loadEnvConfig } from "@next/env";
import path from "node:path";
import { defineCliConfig } from "sanity/cli";

// Reuse the frontend's environment file so the project ID is configured in one place.
loadEnvConfig(path.resolve(process.cwd(), "../../frontend"));

const { sanityEnvironment } = await import("./env");

if (!sanityEnvironment.isConfigured) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in frontend/.env.local before using the Sanity CLI.",
  );
}

export default defineCliConfig({
  api: {
    projectId: sanityEnvironment.projectId,
    dataset: sanityEnvironment.dataset,
  },
});
