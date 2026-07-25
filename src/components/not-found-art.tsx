"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const DIGITS = ["4", "0", "4"];

/** The digits scatter away from the pointer, and snap back when it leaves. */
export function NotFoundArt() {
  const reduced = useReduced();
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="relative z-10 flex select-none"
      onPointerLeave={() => setActive(null)}
    >
      {DIGITS.map((digit, i) => {
        const influence =
          active === null ? 0 : Math.max(0, 1 - Math.abs(active - i) / 2);

        return (
          <motion.span
            key={i}
            onPointerEnter={() => !reduced && setActive(i)}
            className="font-display text-[clamp(6rem,26vw,16rem)] leading-none font-bold tracking-tighter"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{
              opacity: 1,
              y: reduced ? 0 : -influence * 22,
              rotate: reduced ? 0 : influence * (i === 0 ? -7 : i === 2 ? 7 : 0),
            }}
            transition={{
              opacity: { duration: 0.7, ease: ease.outExpo, delay: i * 0.08 },
              y: { type: "spring", stiffness: 260, damping: 16 },
              rotate: { type: "spring", stiffness: 260, damping: 16 },
            }}
            style={{
              fontVariationSettings: `"wght" ${500 + influence * 300}`,
              color: influence > 0.6 ? "var(--warm)" : undefined,
            }}
          >
            {digit}
          </motion.span>
        );
      })}
    </div>
  );
}
