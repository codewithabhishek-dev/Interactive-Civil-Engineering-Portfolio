import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { sanityEnvironment } from "../env";

const builder = createImageUrlBuilder({
  projectId: sanityEnvironment.projectId,
  dataset: sanityEnvironment.dataset,
});

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
