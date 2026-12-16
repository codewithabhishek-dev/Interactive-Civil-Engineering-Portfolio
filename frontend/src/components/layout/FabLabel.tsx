/** Small glass label that appears to the left of a floating button on hover or keyboard focus. */
export function FabLabel({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="glass text-foreground pointer-events-none absolute right-full mr-3 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}
