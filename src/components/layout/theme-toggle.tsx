"use client";

import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { useIsClient } from "@/lib/use-is-client";
import { useReduced } from "@/lib/use-reduced";
import { ease } from "@/lib/motion";

/**
 * Sun/moon rendered as one shape: a filled disc with a mask circle that
 * slides across to carve the crescent. The whole control rotates on switch.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduced = useReduced();
  const mounted = useIsClient();

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="bg-surface hover:bg-surface-hover relative grid size-9 place-items-center rounded-[14px] transition-colors"
    >
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        animate={reduced ? undefined : { rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.7, ease: ease.outExpo }}
      >
        <mask id="theme-toggle-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            r="9"
            fill="black"
            animate={{ cx: isDark ? 16 : 30, cy: isDark ? 7 : 0 }}
            initial={false}
            transition={{ duration: 0.6, ease: ease.outExpo }}
          />
        </mask>

        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#theme-toggle-mask)"
          initial={false}
          animate={{ r: isDark ? 9 : 6 }}
          transition={{ duration: 0.6, ease: ease.outExpo }}
        />

        <motion.g
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.5 : 1 }}
          transition={{ duration: 0.4, ease: ease.outExpo }}
          style={{ transformOrigin: "center" }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="12"
              y1="1.6"
              x2="12"
              y2="3.8"
              transform={`rotate(${angle} 12 12)`}
            />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  );
}
