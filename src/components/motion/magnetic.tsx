"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { softSpring } from "@/lib/motion";

/**
 * Pulls its child toward the pointer while hovered. Disabled entirely on
 * coarse pointers and under reduced motion.
 */
export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, softSpring);
  const springY = useSpring(y, softSpring);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}
