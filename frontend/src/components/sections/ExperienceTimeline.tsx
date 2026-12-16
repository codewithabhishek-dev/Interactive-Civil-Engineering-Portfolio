import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import type { Education, Experience } from "@content/types";
import { BulletList } from "@/components/shared/BulletList";
import { Reveal } from "@/components/shared/Reveal";
import { ShowMoreList } from "@/components/shared/ShowMoreList";
import { formatDateRange, formatYearRange } from "@/lib/format";
import { cn } from "@/lib/utils";

interface TreeNodeProps {
  index: number;
  period: string;
  title: string;
  subtitle: string;
  /** Marks the ongoing role or study with a filled, glowing node. */
  current: boolean;
  /** Collapsible details. Omit when there is nothing more to show. */
  details?: ReactNode;
  detailsLabel?: string;
}

/** One branch of the tree: node on the trunk, a branch line, and a glass card. */
function TreeNode({
  index,
  period,
  title,
  subtitle,
  current,
  details,
  detailsLabel = "Details",
}: TreeNodeProps) {
  return (
    <li className="relative pl-10 sm:pl-14">
      <span
        aria-hidden="true"
        className={cn(
          "ring-background absolute top-7 left-0 size-3.5 -translate-x-1/2 rounded-full ring-4",
          current
            ? "bg-accent shadow-[0_0_12px_2px_var(--accent)]"
            : "border-accent bg-background border-2",
        )}
      />
      <span
        aria-hidden="true"
        className="from-accent/60 to-border absolute top-[2.15rem] left-0 h-px w-10 bg-gradient-to-r sm:w-14"
      />
      <Reveal delay={Math.min(index, 4) * 0.06}>
        <article className="glass glass-lift rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="section-label">{period}</p>
            {current ? (
              <span className="text-accent text-xs font-medium">Current</span>
            ) : null}
          </div>
          <h3 className="mt-2 text-lg leading-snug font-semibold sm:text-xl">
            {title}
          </h3>
          {subtitle ? (
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">
              {subtitle}
            </p>
          ) : null}
          {details ? (
            <details open={index === 0} className="group mt-4">
              <summary className="text-accent focus-visible:ring-ring flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-md text-sm font-medium outline-none select-none focus-visible:ring-2 [&::-webkit-details-marker]:hidden">
                {detailsLabel}
                <ChevronDown
                  className="size-4 transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="mt-4 space-y-4 text-sm sm:text-base">
                {details}
              </div>
            </details>
          ) : null}
        </article>
      </Reveal>
    </li>
  );
}

/** Trunk line with the branches hanging off it. Centred and width-limited so long lists stay tidy. */
function Tree({ children, noun }: { children: ReactNode; noun: string }) {
  return (
    <ol className="relative mx-auto max-w-3xl space-y-6 pl-0">
      <span
        aria-hidden="true"
        className="from-accent/70 via-border absolute top-4 bottom-0 left-0 w-px bg-gradient-to-b to-transparent"
      />
      <ShowMoreList noun={noun}>{children}</ShowMoreList>
    </ol>
  );
}

function Description({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="text-muted-foreground leading-relaxed break-words whitespace-pre-line">
      {text}
    </p>
  );
}

export function ExperienceTimeline({
  experience,
}: {
  experience: Experience[];
}) {
  return (
    <Tree noun="roles">
      {experience.map((job, index) => {
        const hasDetails = Boolean(
          job.description || job.responsibilities?.length,
        );
        return (
          <TreeNode
            key={job._id}
            index={index}
            current={job.currentlyWorking}
            period={formatDateRange(
              job.startDate,
              job.endDate,
              job.currentlyWorking,
            )}
            title={job.jobTitle}
            subtitle={[job.company, job.location, job.employmentType]
              .filter(Boolean)
              .join(" · ")}
            detailsLabel="Responsibilities"
            details={
              hasDetails ? (
                <>
                  <Description text={job.description} />
                  <BulletList items={job.responsibilities} />
                </>
              ) : undefined
            }
          />
        );
      })}
    </Tree>
  );
}

export function EducationTimeline({ education }: { education: Education[] }) {
  return (
    <Tree noun="qualifications">
      {education.map((item, index) => (
        <TreeNode
          key={item._id}
          index={index}
          current={item.currentlyStudying}
          period={formatYearRange(
            item.startYear,
            item.endYear,
            item.currentlyStudying,
          )}
          title={[item.degree, item.fieldOfStudy].filter(Boolean).join(", ")}
          subtitle={[item.institution, item.location]
            .filter(Boolean)
            .join(" · ")}
          details={
            item.description ? (
              <Description text={item.description} />
            ) : undefined
          }
        />
      ))}
    </Tree>
  );
}
