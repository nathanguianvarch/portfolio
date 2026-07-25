"use client";

import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { motion } from "motion/react";

type Tag = "div" | "p" | "span" | "header" | "a";

/**
 * Animates in on mount (as opposed to on scroll - that's `Reveal`).
 *
 * When motion is reduced it renders a plain element with no inline animation
 * styles at all, so nothing can be left stranded at its first frame.
 *
 * Pass-through props are listed explicitly rather than spreading
 * HTMLAttributes, whose DOM `onAnimationStart` clashes with motion's.
 */
export function Entry({
  children,
  className,
  style,
  delay = 0,
  y = 18,
  duration = 0.9,
  as = "div",
  href,
  id,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  y?: number;
  duration?: number;
  as?: Tag;
  href?: string;
  id?: string;
  "aria-label"?: string;
}) {
  const reduced = useReduced();
  const shared = { className, style, id, href, "aria-label": ariaLabel };

  if (reduced) {
    const Static = as;
    return <Static {...shared}>{children}</Static>;
  }

  const Animated = motion[as];

  return (
    <Animated
      {...shared}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: ease.outExpo, delay }}
    >
      {children}
    </Animated>
  );
}
