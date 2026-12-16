"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import type { EngineeringModelViewerProps } from "./EngineeringModelViewer";

const EngineeringModelViewer = dynamic(
  () => import("./EngineeringModelViewer"),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="blueprint-grid bg-viewer section-label flex h-[min(70svh,38rem)] min-h-80 items-center justify-center rounded-2xl border"
      >
        Preparing 3D viewer…
      </div>
    ),
  },
);

/**
 * Loads Three.js and the model only when the viewer scrolls near the viewport,
 * so the rest of the page is never blocked by the 3D bundle.
 */
export function ProjectModelViewer(props: EngineeringModelViewerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "300px" });

  return (
    <div ref={ref}>
      {near ? (
        <EngineeringModelViewer {...props} />
      ) : (
        <div className="blueprint-grid bg-viewer h-[min(70svh,38rem)] min-h-80 rounded-2xl border" />
      )}
    </div>
  );
}
