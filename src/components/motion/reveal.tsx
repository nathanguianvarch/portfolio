"use client";

import { motion } from "motion/react";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { duration, ease, viewportOnce } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 26 },
  down: { y: -26 },
  left: { x: 26 },
  right: { x: -26 },
  none: {},
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  as = "div",
  blur = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  as?: "div" | "span" | "li" | "section";
  blur?: boolean;
}) {
  const reduced = useReduced();
  const Component = motion[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={cn(className)}
      initial={{
        opacity: 0,
        ...offset[direction],
        filter: blur ? "blur(8px)" : undefined,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: blur ? "blur(0px)" : undefined }}
      viewport={viewportOnce}
      transition={{ duration: duration.base, ease: ease.outExpo, delay }}
    >
      {children}
    </Component>
  );
}
