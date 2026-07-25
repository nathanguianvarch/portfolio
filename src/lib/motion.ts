import type { Transition, Variants } from "motion/react";

/**
 * Shared easing curves. Keeping every animation on the same handful of curves
 * is most of what makes a site feel designed rather than assembled.
 */
export const ease = {
  /** Fast out, long gentle settle. The default for entrances. */
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

/** Soft spring for cursor-following and magnetic elements. */
export const softSpring: Transition = {
  type: "spring",
  stiffness: 150,
  damping: 20,
  mass: 0.6,
};

/**
 * Same critically damped spring as the recap app (dampingRatio 1, response
 * 0.35s): no overshoot, settles quickly. Used for entrances.
 */
export const recapSpring: Transition = {
  type: "spring",
  stiffness: 322,
  damping: 35.9,
  mass: 1,
};

export const duration = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
} as const;

/** Viewport config shared by every scroll-triggered reveal. */
export const viewportOnce = { once: true, margin: "-12% 0px -12% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.outExpo },
  },
};

/** Parent variant that cascades children. Pair with `fadeUp` on the children. */
export function stagger(each = 0.06, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: each, delayChildren: delay },
    },
  };
}
