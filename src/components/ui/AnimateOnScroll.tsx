"use client";

import { useIntersection } from "@/hooks/useIntersection";
import type { ReactNode } from "react";

type Animation = "pop-in" | "shrink" | "expand" | "fade-up";

interface Props {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
}

export default function AnimateOnScroll({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
}: Props) {
  const [ref, visible] = useIntersection();

  return (
    <div
      ref={ref}
      className={`${visible ? `animate-${animation}` : "animate-hidden"} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
