"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal scroller. The content is rendered twice and the track
 * wraps at exactly half its width, so the loop has no visible seam.
 */
export function Marquee({
  children,
  className,
  speed = 40,
  reverse = false,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  className?: string;
  /** Pixels per second. */
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const x = useMotionValue(0);
  const reduced = useReduced();

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    if (pauseOnHover && hovered.current) return;
    const track = trackRef.current;
    if (!track) return;

    const half = track.scrollWidth / 2;
    if (half === 0) return;

    const step = (speed * delta) / 1000;
    let next = x.get() + (reverse ? step : -step);

    if (next <= -half) next += half;
    if (next >= 0) next -= half;

    x.set(next);
  });

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
