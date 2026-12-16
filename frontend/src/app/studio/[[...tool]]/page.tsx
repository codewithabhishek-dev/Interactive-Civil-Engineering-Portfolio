import { sanityEnvironment } from "../../../../../sanity/engineering-projects/env";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../../sanity/engineering-projects/sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!sanityEnvironment.isConfigured) {
    return (
      <main className="flex min-h-svh items-center justify-center p-6 text-center">
        <p>
          Configure NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
          to open Sanity Studio.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
