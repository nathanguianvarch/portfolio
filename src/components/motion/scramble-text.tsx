"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}=+*";

/**
 * Terminal-style decode. Runs once on entering the viewport, and again on
 * hover when `hoverReplay` is set.
 */
export function ScrambleText({
  text,
  className,
  speed = 28,
  hoverReplay = true,
}: {
  text: string;
  className?: string;
  /** Milliseconds per tick. */
  speed?: number;
  hoverReplay?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReduced();
  const [output, setOutput] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (reduced) return;
    if (timer.current) clearInterval(timer.current);

    let frame = 0;
    const total = text.length * 2.2;

    timer.current = setInterval(() => {
      const revealed = Math.floor((frame / total) * text.length);
      setOutput(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealed) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );

      frame += 1;
      if (frame > total) {
        if (timer.current) clearInterval(timer.current);
        setOutput(text);
      }
    }, speed);
  }, [reduced, speed, text]);

  useEffect(() => {
    if (inView) run();
  }, [inView, run]);

  useEffect(() => () => void (timer.current && clearInterval(timer.current)), []);

  return (
    <span
      ref={ref}
      className={cn("tabular-nums", className)}
      onMouseEnter={hoverReplay ? run : undefined}
      aria-label={text}
    >
      <span aria-hidden>{output}</span>
    </span>
  );
}
