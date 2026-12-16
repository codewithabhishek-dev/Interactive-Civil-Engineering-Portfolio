import { Download } from "lucide-react";
import { resumeDownloadUrl } from "@/lib/sanity-files";
import { cn } from "@/lib/utils";
import { FabLabel } from "./FabLabel";
import { FAB_ICON_STROKE, fabClass, fabIconClass } from "./fabStyles";
import { ThemeToggle } from "./ThemeToggle";

interface FloatingActionsProps {
  resumeUrl?: string;
  personName?: string;
}

/** Fixed bottom-right stack of circular glass buttons: theme (top) and resume (bottom). */
export function FloatingActions({
  resumeUrl,
  personName,
}: FloatingActionsProps) {
  return (
    <div className="fixed right-4 bottom-[calc(2rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-5 sm:right-6 sm:bottom-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <ThemeToggle />
      {resumeUrl ? (
        <a
          href={resumeDownloadUrl(resumeUrl, personName)}
          aria-label="Download resume"
          className={cn(fabClass, "text-accent")}
        >
          <Download
            className={fabIconClass}
            strokeWidth={FAB_ICON_STROKE}
            aria-hidden
          />
          <FabLabel>Download resume</FabLabel>
        </a>
      ) : (
        <span
          role="link"
          aria-disabled="true"
          aria-label="Resume not available yet"
          className={cn(
            fabClass,
            "text-muted-foreground cursor-not-allowed active:scale-100",
          )}
        >
          <Download
            className={fabIconClass}
            strokeWidth={FAB_ICON_STROKE}
            aria-hidden
          />
          <FabLabel>Resume not uploaded yet</FabLabel>
        </span>
      )}
    </div>
  );
}
