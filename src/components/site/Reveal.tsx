import type { ReactNode } from "react";

/**
 * A block of a section. Content is always visible: the old scroll-in animation was switched off
 * with !important rules, so it only cost an observer and an inline style per block.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
