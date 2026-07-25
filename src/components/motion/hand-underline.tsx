"use client";

import { ease, viewportOnce } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/**
 * Hand-drawn stroke that draws itself under a word when it scrolls into
 * view - the single loose gesture in an otherwise precise layout.
 */
export function HandUnderline({
  children,
  className,
  delay = 0.35,
  color = "var(--warm)",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  color?: string;
}) {
  const reduced = useReduced();

  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      {children}
      <svg
        className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full overflow-visible"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M2 8.5C34 3.2 78 1.8 122 3.4c26 1 52 3.4 76 6.1"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.9, ease: ease.outExpo, delay }}
        />
      </svg>
    </span>
  );
}
