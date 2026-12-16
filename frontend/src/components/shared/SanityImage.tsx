import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { SanityImageWithAlt } from "@content/types";
import { hasImage, imageUrl } from "@/lib/images";
import { cn } from "@/lib/utils";

interface SanityImageProps {
  image: SanityImageWithAlt | null | undefined;
  sizes: string;
  /** Width used to build the source URL; the browser picks the final size from `sizes`. */
  width?: number;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

/** Fills its (relatively positioned) parent. Renders a neutral placeholder when the image is missing. */
export function SanityImage({
  image,
  sizes,
  width = 1600,
  priority,
  className,
  fallbackLabel = "Image not available",
}: SanityImageProps) {
  const src = hasImage(image) ? imageUrl(image, width) : null;

  if (!src) {
    return (
      <div
        role="img"
        aria-label={fallbackLabel}
        className="blueprint-grid bg-muted text-muted-foreground absolute inset-0 flex items-center justify-center"
      >
        <ImageOff className="size-6 opacity-50" aria-hidden />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={image?.alt ?? ""}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
