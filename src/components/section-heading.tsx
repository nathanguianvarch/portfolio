"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Every section opens the same way: a small tracked label, then a big tight
 * heading, centred. Repetition is what makes the page feel composed.
 */
export function SectionHeading({
  label,
  title,
  intro,
  className,
  align = "center",
}: {
  label: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <Reveal>
        <span className="bg-surface text-ink-muted mb-5 inline-block rounded-full px-3 py-1 text-[12px] font-semibold tracking-wide">
          {label}
        </span>
      </Reveal>

      <h2 className="max-w-4xl text-[clamp(2.2rem,5.5vw,4rem)] leading-[0.98] font-extrabold">
        <TextReveal text={title} stagger={0.02} />
      </h2>

      {intro ? <div className="mt-5 max-w-2xl">{intro}</div> : null}
    </div>
  );
}
