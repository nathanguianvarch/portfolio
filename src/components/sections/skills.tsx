"use client";

import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { scrollIn } from "@/components/motion/scroll-in";
import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";
import {
  coreSkills,
  marqueeSkills,
  secondarySkills,
} from "@/data/skills";
import { useReduced } from "@/lib/use-reduced";
import { motion } from "motion/react";

export function Skills() {
  const reduced = useReduced();

  return (
    <section
      id="stack"
      className="relative overflow-hidden px-6 py-28 sm:py-36"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          label="Stack"
          title="What I reach for."
          intro={
            <p className="text-ink-muted text-lg">
              Web and mobile, ranked by what I actually build with, not by what fills a grid.
            </p>
          }
        />

        {/* Tier 1 - the core stack, given the room it deserves. */}
        <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
          {coreSkills.map((skill, i) => (
            <SkillItem
              key={skill.name}
              reduced={reduced}
              delay={(i % 4) * 0.07}
            >
              <motion.span
                className="text-ink mb-5 block"
                whileHover={reduced ? undefined : { y: -6, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 340, damping: 18 }}
              >
                <TechIcon name={skill.icon} className="size-9 sm:size-11" />
              </motion.span>

              <span className="font-display text-[clamp(1.15rem,2vw,1.6rem)] leading-[1.05] font-bold tracking-[-0.03em] whitespace-pre-line">
                {skill.caption}
              </span>

              <span className="text-ink-faint mt-2 text-[10px] tracking-[0.14em] uppercase">
                {skill.name}
              </span>
            </SkillItem>
          ))}
        </ul>

        {/* Tier 2 - real, but supporting. */}
        <Reveal delay={0.1} className="mt-20">
          <ul className="flex flex-wrap justify-center gap-2.5">
            {secondarySkills.map((skill) => (
              <li key={skill.name}>
                <span className="bg-surface hover:bg-surface-hover text-ink-muted hover:text-ink flex items-center gap-2 rounded-[14px] px-3.5 py-2 text-sm transition-colors">
                  <TechIcon name={skill.icon} className="size-4" />
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

      </div>

      {/* Background marquee, sitting well behind the content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 opacity-[0.045]"
      >
        <Marquee speed={26}>
          {marqueeSkills.map((name) => (
            <span
              key={name}
              className="font-display px-6 text-[7vw] leading-none font-bold tracking-tighter whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/**
 * Plain <li> under reduced motion - a motion element would keep the
 * server-rendered `opacity: 0` forever, since no animation runs to clear it.
 */
function SkillItem({
  reduced,
  delay,
  children,
}: {
  reduced: boolean;
  delay: number;
  children: React.ReactNode;
}) {
  const { Shell, props } = scrollIn(reduced, "li", {
    y: 22,
    delay,
    duration: 0.7,
  });

  return (
    <Shell {...props} className="group flex flex-col items-center text-center">
      {children}
    </Shell>
  );
}
