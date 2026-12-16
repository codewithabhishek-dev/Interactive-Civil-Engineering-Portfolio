import type { SanityImageWithAlt } from "@content/types";
import { urlFor } from "@content/image";

export function hasImage(
  image: SanityImageWithAlt | null | undefined,
): image is SanityImageWithAlt {
  return Boolean(image?.asset?._ref);
}

/** Builds an optimised Sanity image URL, or `null` when no image is set. */
export function imageUrl(
  image: SanityImageWithAlt | null | undefined,
  width: number,
  height?: number,
): string | null {
  if (!hasImage(image)) return null;
  let builder = urlFor(image).width(width).auto("format");
  if (height) builder = builder.height(height).fit("crop");
  return builder.url();
}
