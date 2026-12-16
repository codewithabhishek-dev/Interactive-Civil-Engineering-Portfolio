import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LinkButtonProps = ComponentProps<typeof Link> &
  Parameters<typeof buttonVariants>[0];

/** shadcn button styling on a Next.js link, so navigation stays a real anchor. */
export function LinkButton({
  variant,
  size = "lg",
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant, size }),
        "h-11 rounded-xl px-6 text-sm font-medium",
        className,
      )}
      {...props}
    />
  );
}
