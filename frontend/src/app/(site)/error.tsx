"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] Unhandled route error:", error);
  }, [error]);

  return (
    <div className="container-page flex min-h-svh flex-col items-center justify-center gap-6 pt-24 text-center">
      <p className="section-label">Something went wrong</p>
      <h1 className="text-display">This page could not be loaded</h1>
      <p className="text-muted-foreground max-w-md text-lg">
        Please try again. If the problem continues, come back in a few minutes.
      </p>
      <Button size="lg" className="h-11 rounded-xl px-6" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
