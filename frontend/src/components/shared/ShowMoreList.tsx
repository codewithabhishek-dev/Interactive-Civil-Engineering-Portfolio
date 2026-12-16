"use client";

import { ChevronDown } from "lucide-react";
import { Children, useState } from "react";
import type { ReactNode } from "react";

interface ShowMoreListProps {
  children: ReactNode;
  /** How many items are visible before the "Show all" control. */
  initial?: number;
  noun?: string;
}

/** Renders `<li>` children, collapsing everything past `initial` behind a toggle. */
export function ShowMoreList({
  children,
  initial = 4,
  noun = "entries",
}: ShowMoreListProps) {
  const items = Children.toArray(children);
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initial);
  const hidden = items.length - initial;

  return (
    <>
      {visible}
      {hidden > 0 ? (
        <li className="relative pl-10 sm:pl-14">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="glass hover:text-accent focus-visible:ring-ring inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2"
          >
            {expanded ? `Show fewer ${noun}` : `Show ${hidden} more ${noun}`}
            <ChevronDown
              className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
              aria-hidden
            />
          </button>
        </li>
      ) : null}
    </>
  );
}
