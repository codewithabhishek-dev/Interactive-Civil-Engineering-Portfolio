"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import type { ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { FabLabel } from "./FabLabel";
import { FAB_ICON_STROKE, fabClass, fabIconClass } from "./fabStyles";

const THEME_EVENT = "theme-preference-change";

const options = [
  {
    value: "light",
    label: "Light theme",
    Icon: Sun,
    tone: "text-icon-sun",
  },
  {
    value: "dark",
    label: "Dark theme",
    Icon: Moon,
    tone: "text-icon-moon",
  },
  {
    value: "system",
    label: "System theme",
    Icon: Monitor,
    tone: "text-icon-system",
  },
] as const satisfies readonly {
  value: ThemePreference;
  label: string;
  Icon: typeof Sun;
  tone: string;
}[];

function readPreference(): ThemePreference {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" || stored === "system"
    ? stored
    : "dark";
}

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function applyTheme(preference: ThemePreference) {
  const dark =
    preference === "dark" ||
    (preference === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

/** Circular theme button. Opens a small stack of circular Light / Dark / System choices. */
export function ThemeToggle() {
  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    (): ThemePreference => "dark",
  );
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep the page in sync with the preference, and follow OS changes while on "system".
  useEffect(() => {
    applyTheme(preference);
    if (preference !== "system") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [preference]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function select(next: ThemePreference) {
    localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
    setOpen(false);
  }

  const current = options.find((option) => option.value === preference)!;

  return (
    <div ref={rootRef} className="relative flex flex-col items-center">
      <AnimatePresence>
        {open ? (
          <motion.div
            role="radiogroup"
            aria-label="Colour theme"
            className="absolute bottom-full mb-3 flex flex-col gap-3"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            {options.map(({ value, label, Icon, tone }) => {
              const selected = preference === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={label}
                  onClick={() => select(value)}
                  className={cn(
                    fabClass,
                    tone,
                    selected && "ring-2 ring-current",
                  )}
                >
                  <Icon
                    className={fabIconClass}
                    strokeWidth={FAB_ICON_STROKE}
                    aria-hidden
                  />
                  <FabLabel>{label}</FabLabel>
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Theme: ${current.label.replace(" theme", "")}. Change theme`}
        onClick={() => setOpen((value) => !value)}
        className={cn(fabClass, current.tone)}
      >
        <current.Icon
          className={fabIconClass}
          strokeWidth={FAB_ICON_STROKE}
          aria-hidden
        />
        {open ? null : <FabLabel>Change theme</FabLabel>}
      </button>
    </div>
  );
}
