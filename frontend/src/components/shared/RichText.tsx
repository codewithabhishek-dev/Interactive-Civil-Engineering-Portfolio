import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";

export function RichText({
  value,
}: {
  value: PortableTextBlock[] | undefined;
}) {
  if (!value?.length) return null;
  return (
    <div className="text-muted-foreground mx-auto max-w-prose space-y-5 text-base leading-relaxed sm:text-lg [&_ul]:list-disc [&_ul]:pl-6">
      <PortableText value={value} />
    </div>
  );
}
