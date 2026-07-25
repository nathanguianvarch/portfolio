"use client";

import { ease, recapSpring, viewportOnce } from "@/lib/motion";
import { motion } from "motion/react";

/**
 * Props for an element that fades up as it scrolls into view.
 *
 * The server renders with animation enabled, so `initial` gets baked into the
 * SSR markup as `opacity: 0`. If the client then decides motion is reduced,
 * no animation ever runs to clear it and the element stays invisible - so
 * under reduced motion we must render a *plain* element, not a motion one
 * with its animation props stripped.
 *
 *   const { Shell, props } = scrollIn(reduced, "article", { delay });
 *   <Shell {...props} className="…">
 */
export function scrollIn<T extends "article" | "li" | "div" | "section">(
  reduced: boolean,
  tag: T,
  {
    y = 26,
    delay = 0,
    duration = 0.75,
    spring = false,
  }: { y?: number; delay?: number; duration?: number; spring?: boolean } = {},
) {
  if (reduced) {
    return { Shell: tag, props: {} as Record<string, never> };
  }

  return {
    Shell: motion[tag],
    props: {
      initial: { opacity: 0, y },
      whileInView: { opacity: 1, y: 0 },
      viewport: viewportOnce,
      transition: spring
        ? { ...recapSpring, delay }
        : { duration, ease: ease.outExpo, delay },
    },
  };
}
