"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { stripEmphasis, toWords } from "@/lib/copy";

/**
 * Apple-style body copy: the sentence sits in muted grey with only the words
 * that carry the meaning at full contrast, and each word brightens as the
 * paragraph travels through the viewport.
 *
 * Wrap the words to emphasise in *asterisks*.
 */
export function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReduced();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });

  const words = toWords(text);
  const plain = stripEmphasis(text);

  if (reduced) {
    return (
      // The ref must stay attached even here, or useScroll throws.
      <p ref={ref} className={cn("text-ink-muted", className)}>
        {words.map((word, i) => (
          <span key={i} className={word.em ? "text-ink" : undefined}>
            {word.tight ? "" : " "}
            {word.text}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className={cn("text-ink-muted flex flex-wrap", className)}
      aria-label={plain}
    >
      {words.map((word, i) => (
        <Word
          key={`${word.text}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 2) / words.length]}
          em={word.em}
          // No trailing gap when the next word is punctuation.
          gap={!words[i + 1]?.tight}
        >
          {word.text}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  em,
  gap,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  em: boolean;
  gap: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);

  return (
    <span className={cn("inline-block", gap && "mr-[0.28em]")} aria-hidden>
      <motion.span style={{ opacity }} className={em ? "text-ink" : undefined}>
        {children}
      </motion.span>
    </span>
  );
}
