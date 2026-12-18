import { ThemeToggle } from "./ThemeToggle";

/** Fixed bottom-right theme switch. */
export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-[calc(2rem+env(safe-area-inset-bottom))] z-50 sm:right-6 sm:bottom-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <ThemeToggle />
    </div>
  );
}
