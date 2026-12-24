import type { ReactNode } from "react";

export function Reveal({ children, className = "", delay }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal-lite ${className}`} data-delay={delay}>{children}</div>;
}
