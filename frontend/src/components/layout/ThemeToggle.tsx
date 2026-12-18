"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import type { ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { FabLabel } from "./FabLabel";
import { FAB_ICON_STROKE, fabClass } from "./fabStyles";

const THEME_EVENT = "theme-preference-change";
const DARK_QUERY = "(prefers-color-scheme: dark)";

type ResolvedTheme = "light" | "dark";

function readPreference(): ThemePreference {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" || stored === "system"
    ? stored
    : "dark";
}

function readTheme(): ResolvedTheme {
  const preference = readPreference();
  if (preference === "system") {
    return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
  }
  return preference;
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  query.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    query.removeEventListener("change", onChange);
  };
}

const CYCLE = {
  light: {
    next: "dark",
    label: "Light theme",
    Icon: Sun,
    tone: "text-icon-sun",
  },
  dark: {
    next: "system",
    label: "Dark theme",
    Icon: Moon,
    tone: "text-icon-moon",
  },
  system: {
    next: "light",
    label: "System theme",
    Icon: Monitor,
    tone: "text-icon-system",
  },
} as const satisfies Record<
  ThemePreference,
  { next: ThemePreference; label: string; Icon: typeof Sun; tone: string }
>;

/** Circular button that cycles Light, Dark and System with a single click. */
export function ThemeToggle() {
  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    (): ThemePreference => "dark",
  );
  const theme = useSyncExternalStore(
    subscribe,
    readTheme,
    (): ResolvedTheme => "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const { next, label, Icon, tone } = CYCLE[preference];

  function toggle() {
    localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      aria-label={`${label} active. Switch to ${CYCLE[next].label.toLowerCase()}`}
      onClick={toggle}
      className={cn(fabClass, tone)}
    >
      <Icon
        className={cn("size-6", preference !== "system" && "fill-current")}
        strokeWidth={FAB_ICON_STROKE}
        aria-hidden
      />
      <FabLabel>{label}</FabLabel>
    </button>
  );
}
