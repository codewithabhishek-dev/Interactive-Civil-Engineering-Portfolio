"use client";

import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ViewerToolbarProps {
  isFullscreen: boolean;
  autoRotate: boolean;
  onReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleRotate: () => void;
  onToggleFullscreen: () => void;
}

function ToolButton({
  label,
  onClick,
  children,
  pressed,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  pressed?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      onClick={onClick}
      className="glass hover:text-accent size-10 rounded-xl border-0 transition-all active:scale-95"
    >
      {children}
    </Button>
  );
}

export function ViewerToolbar({
  isFullscreen,
  autoRotate,
  onReset,
  onZoomIn,
  onZoomOut,
  onToggleRotate,
  onToggleFullscreen,
}: ViewerToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="3D viewer controls"
      className="flex flex-wrap gap-1.5 sm:gap-2"
    >
      <ToolButton label="Zoom in" onClick={onZoomIn}>
        <ZoomIn aria-hidden />
      </ToolButton>
      <ToolButton label="Zoom out" onClick={onZoomOut}>
        <ZoomOut aria-hidden />
      </ToolButton>
      <ToolButton
        label={autoRotate ? "Pause rotation" : "Start rotation"}
        onClick={onToggleRotate}
        pressed={autoRotate}
      >
        {autoRotate ? <Pause aria-hidden /> : <Play aria-hidden />}
      </ToolButton>
      <ToolButton label="Reset view" onClick={onReset}>
        <RotateCcw aria-hidden />
      </ToolButton>
      <ToolButton
        label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        onClick={onToggleFullscreen}
      >
        {isFullscreen ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
      </ToolButton>
    </div>
  );
}
