import type { ReactNode } from "react";

// Preserve the layout wrapper for sections shared with the previous canvas.
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal-lite ${className}`}>{children}</div>;
}
