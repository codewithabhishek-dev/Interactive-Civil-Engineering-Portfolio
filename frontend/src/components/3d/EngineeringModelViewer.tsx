"use client";

import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { AlertTriangle, Info } from "lucide-react";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ModelErrorBoundary } from "./ModelErrorBoundary";
import { ModelScene } from "./ModelScene";
import type { ModelSceneHandle } from "./ModelScene";
import { ViewerToolbar } from "./ViewerToolbar";

export interface EngineeringModelViewerProps {
  /** URL of a .glb file. Comes from Sanity for real projects. */
  modelUrl: string;
  title?: string;
  autoRotate?: boolean;
  /** Short description of the model, shown in the information panel. */
  description?: string;
  /** Honest notes on what the model supports (e.g. no floor selection). */
  capabilityNotes?: string;
  /** Shown instead of the canvas when WebGL or the model fails. */
  fallback?: ReactNode;
}

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function LoadingOverlay() {
  const { progress, active } = useProgress();
  if (!active && progress >= 100) return null;
  const percent = Math.round(progress);
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-viewer/80 absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 backdrop-blur-sm"
    >
      <p className="section-label">Loading 3D model · {percent}%</p>
      <div className="bg-border h-px w-48">
        <div
          className="bg-accent h-px transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function ViewerFallback({
  message,
  children,
}: {
  message: string;
  children?: ReactNode;
}) {
  return (
    <div className="blueprint-grid bg-viewer relative flex size-full min-h-80 flex-col items-center justify-center gap-4 p-6 text-center">
      {children}
      <AlertTriangle className="text-muted-foreground size-6" aria-hidden />
      <p role="alert" className="max-w-sm text-sm">
        {message}
      </p>
    </div>
  );
}

export default function EngineeringModelViewer({
  modelUrl,
  title = "3D Viewer",
  autoRotate: autoRotateProp = true,
  description,
  capabilityNotes,
  fallback,
}: EngineeringModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneHandle = useRef<ModelSceneHandle | null>(null);
  // This component is only ever rendered in the browser (dynamic import, ssr: false),
  // so browser capabilities can be read during the first render.
  const [webglSupported] = useState(canUseWebGL);
  const [failed, setFailed] = useState(false);
  const [autoRotate, setAutoRotate] = useState(
    () =>
      autoRotateProp &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isCompact] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );

  useEffect(() => {
    const sync = () =>
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await container.requestFullscreen();
    } catch (error) {
      console.error("[3d] Fullscreen request failed:", error);
    }
  }, []);

  const handleReady = useCallback((handle: ModelSceneHandle) => {
    sceneHandle.current = handle;
  }, []);
  const handleLoaded = useCallback(() => undefined, []);
  const handleError = useCallback(() => setFailed(true), []);

  const unavailable = failed || webglSupported === false;

  return (
    <div
      ref={containerRef}
      className="border-border bg-viewer relative h-[min(70svh,38rem)] min-h-80 w-full overflow-hidden rounded-2xl border data-[fullscreen=true]:h-svh data-[fullscreen=true]:border-0"
      data-fullscreen={isFullscreen}
    >
      {unavailable ? (
        <ViewerFallback
          message={
            failed
              ? "The 3D model could not be loaded. The rest of the project is still available below."
              : "Your browser does not support WebGL, so the 3D viewer is unavailable."
          }
        >
          {fallback}
        </ViewerFallback>
      ) : webglSupported ? (
        <>
          <ModelErrorBoundary onError={handleError}>
            <Canvas
              dpr={isCompact ? [1, 1.5] : [1, 2]}
              camera={{ fov: 35, near: 0.1, far: 1000, position: [14, 10, 14] }}
              gl={{
                antialias: !isCompact,
                powerPreference: "high-performance",
              }}
              aria-label={`Interactive 3D model: ${title}`}
              className="touch-pan-y"
            >
              <Suspense fallback={null}>
                <ModelScene
                  modelUrl={modelUrl}
                  autoRotate={autoRotate}
                  onReady={handleReady}
                  onLoaded={handleLoaded}
                />
              </Suspense>
            </Canvas>
          </ModelErrorBoundary>
          <LoadingOverlay />

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
            <span className="glass section-label pointer-events-auto rounded-xl px-3 py-2">
              {title}
            </span>
            {description || capabilityNotes ? (
              <button
                type="button"
                aria-expanded={showInfo}
                aria-label="Model information"
                onClick={() => setShowInfo((value) => !value)}
                className="glass hover:text-accent pointer-events-auto flex size-10 items-center justify-center rounded-xl transition-colors"
              >
                <Info className="size-4" aria-hidden />
              </button>
            ) : null}
          </div>

          {showInfo ? (
            <div className="glass absolute top-16 right-3 z-10 max-w-[calc(100%-1.5rem)] space-y-2 rounded-xl p-4 text-sm sm:right-4 sm:max-w-xs">
              {description ? <p>{description}</p> : null}
              {capabilityNotes ? (
                <p className="text-muted-foreground">{capabilityNotes}</p>
              ) : null}
            </div>
          ) : null}

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4">
            <ViewerToolbar
              isFullscreen={isFullscreen}
              autoRotate={autoRotate}
              onReset={() => sceneHandle.current?.reset()}
              onZoomIn={() => sceneHandle.current?.zoom(0.75)}
              onZoomOut={() => sceneHandle.current?.zoom(1.33)}
              onToggleRotate={() => setAutoRotate((value) => !value)}
              onToggleFullscreen={toggleFullscreen}
            />
            <p className="text-muted-foreground glass hidden rounded-lg px-2.5 py-1.5 text-xs sm:block">
              Drag to rotate · Scroll to zoom · Right-drag to pan
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
