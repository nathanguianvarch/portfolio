"use client";

import { site } from "@/data/site";
import { WordReveal } from "@/components/motion/word-reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="px-6 py-28 sm:py-36">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading label="About" title="Who's writing the code." />

        <div className="mt-14 flex flex-col gap-8 sm:mt-16">
          <WordReveal
            text={site.about.body}
            className="text-[clamp(1.3rem,2.6vw,2rem)] leading-[1.35] font-semibold"
          />
          <WordReveal
            text={site.about.body2}
            className="text-[clamp(1.05rem,1.7vw,1.35rem)] leading-[1.55]"
          />
        </div>

      </div>
    </section>
  );
}
