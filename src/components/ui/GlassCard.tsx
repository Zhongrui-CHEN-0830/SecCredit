import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", hover = true }: Props) {
  return (
    <div
      className={`glass rounded-2xl p-6 ${hover ? "transition-transform duration-300 hover:scale-[1.02]" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
