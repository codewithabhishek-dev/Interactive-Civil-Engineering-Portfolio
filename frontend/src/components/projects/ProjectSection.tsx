import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** Project-page block: centred heading, then content (narrow by default, full width when `wide`). */
export function ProjectSection({
  label,
  title,
  children,
  wide = false,
}: {
  label: string;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section className="space-y-10">
      <SectionHeading label={label} title={title} />
      <Reveal className={wide ? undefined : "mx-auto max-w-4xl"}>
        {children}
      </Reveal>
    </section>
  );
}
