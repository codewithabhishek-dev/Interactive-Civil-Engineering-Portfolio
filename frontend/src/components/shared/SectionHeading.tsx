import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  label: string;
  title: string;
  /** Optional element centred beneath the title, e.g. a link. */
  action?: ReactNode;
  className?: string;
}

/** Centred section name: small label, semi-bold title, short accent rule. */
export function SectionHeading({
  index,
  label,
  title,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "mx-auto flex max-w-3xl flex-col items-center gap-4 text-center",
          className,
        )}
      >
        <p className="section-label">
          {index ? <span className="text-accent mr-2.5">{index}</span> : null}
          {label}
        </p>
        <h2 className="text-title text-balance">{title}</h2>
        <span className="bg-accent/70 h-px w-12" aria-hidden="true" />
        {action}
      </div>
    </Reveal>
  );
}
