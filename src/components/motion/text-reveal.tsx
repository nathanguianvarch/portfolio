"use client";

import { ease, viewportOnce } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/**
 * Splits text into characters that rise out of a clipped line - the effect
 * behind the Creatoroly headlines. Words stay unbroken so wrapping is sane,
 * and the whole string is exposed to assistive tech as a single label.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.028,
  duration: dur = 0.9,
  once = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}) {
  const reduced = useReduced();
  const words = text.split(" ");

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  let index = -1;

  return (
    <motion.span
      className={cn("inline-block", className)}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={once ? viewportOnce : { ...viewportOnce, once: false }}
    >
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          aria-hidden
        >
          {[...word].map((char) => {
            index += 1;
            return (
              <motion.span
                key={index}
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "110%" },
                  visible: { y: 0 },
                }}
                transition={{
                  duration: dur,
                  ease: ease.outExpo,
                  delay: delay + index * stagger,
                }}
              >
                {char}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 ? (
            <span className="inline-block">&nbsp;</span>
          ) : null}
        </span>
      ))}
    </motion.span>
  );
}
