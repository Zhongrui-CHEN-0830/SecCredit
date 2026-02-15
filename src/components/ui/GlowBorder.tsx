import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function GlowBorder({ children, className = "" }: Props) {
  return (
    <div className={`glow-border rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}
