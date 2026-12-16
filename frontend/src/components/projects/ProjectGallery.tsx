import type { GalleryImage } from "@content/types";
import { SanityImage } from "@/components/shared/SanityImage";
import { cn } from "@/lib/utils";

export function ProjectGallery({
  images,
}: {
  images: GalleryImage[] | undefined;
}) {
  const valid = images?.filter((image) => image.asset?._ref) ?? [];
  if (!valid.length) return null;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {valid.map((image, index) => (
        <li
          key={image._key}
          className={cn(index % 5 === 0 && valid.length > 2 && "lg:col-span-2")}
        >
          <figure className="space-y-2">
            <div
              className={cn(
                "bg-muted relative overflow-hidden rounded-2xl",
                index % 5 === 0 && valid.length > 2
                  ? "aspect-[16/9]"
                  : "aspect-[4/3]",
              )}
            >
              <SanityImage
                image={image}
                width={1400}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            {image.caption ? (
              <figcaption className="text-muted-foreground text-sm">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}
