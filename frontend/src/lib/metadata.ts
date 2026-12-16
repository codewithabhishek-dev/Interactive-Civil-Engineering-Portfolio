import type { Metadata } from "next";
import type { SanityImageWithAlt } from "@content/types";
import { imageUrl } from "@/lib/images";
import { absoluteUrl } from "@/lib/site";

interface PageMetadataInput {
  title?: string;
  description?: string;
  path: string;
  image?: SanityImageWithAlt | null;
  siteName?: string;
}

/** One place that turns page content into canonical, Open Graph and Twitter metadata. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  siteName,
}: PageMetadataInput): Metadata {
  const ogImage = imageUrl(image, 1200, 630);
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName,
      type: "website",
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
