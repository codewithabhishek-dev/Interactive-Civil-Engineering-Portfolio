import { Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { resumeDownloadUrl } from "@/lib/sanity-files";
import { cn } from "@/lib/utils";

interface ResumeButtonProps {
  /** Resume PDF URL from Sanity (`profile.resumeUrl`). */
  resumeUrl?: string;
  personName?: string;
  variant?: "default" | "outline";
  className?: string;
}

const base = "h-10 gap-2 rounded-xl px-4 text-sm font-medium";

/** Downloads the resume from Sanity. Until a PDF is uploaded it renders a clearly inactive state. */
export function ResumeButton({
  resumeUrl,
  personName,
  variant = "default",
  className,
}: ResumeButtonProps) {
  if (!resumeUrl) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="The resume has not been uploaded yet"
        className={cn(
          buttonVariants({ variant: "outline" }),
          base,
          "text-muted-foreground cursor-not-allowed opacity-60",
          className,
        )}
      >
        <Download aria-hidden /> Resume
      </span>
    );
  }

  return (
    <a
      href={resumeDownloadUrl(resumeUrl, personName)}
      className={cn(buttonVariants({ variant }), base, className)}
    >
      <Download aria-hidden /> Resume
    </a>
  );
}
