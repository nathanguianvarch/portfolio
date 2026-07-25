"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { site } from "@/data/site";
import { parseEmphasis } from "@/lib/copy";
import { Entry } from "@/components/motion/entry";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonChip, ButtonLink } from "@/components/ui/button";

export function Hero({ projectCount }: { projectCount: number }) {
  const tagline = parseEmphasis(site.hero.tagline);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pt-32 pb-24"
    >
      <Halo />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <h1 className="text-[clamp(2.7rem,7.2vw,5.6rem)] leading-[0.95] font-extrabold">
            <span className="block overflow-hidden pb-[0.08em]">
              <TextReveal text="Hi, I'm Nathan" stagger={0.022} />
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <TextReveal text="Guianvarc'h" stagger={0.022} delay={0.28} />
            </span>
          </h1>

          <Entry
            as="p"
            delay={0.75}
            className="text-ink-muted mt-7 max-w-xl text-[clamp(1.05rem,1.7vw,1.35rem)] leading-[1.45]"
          >
            {tagline.map((token, i) =>
              token.em ? (
                <span key={i} className="text-ink font-semibold">
                  {token.text}
                </span>
              ) : (
                <span key={i}>{token.text}</span>
              ),
            )}
          </Entry>

          <Entry delay={0.9} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work" size="lg">
              See my work
              <ButtonChip on="solid">{projectCount}</ButtonChip>
            </ButtonLink>

            <ButtonLink
              href="/cv.pdf"
              download={`CV - ${site.name}.pdf`}
              variant="soft"
              size="lg"
            >
              <Download size={17} />
              Download CV
            </ButtonLink>
          </Entry>
        </div>

        {/* Photo carries the personal half of the page. */}
        <Entry
          delay={0.5}
          y={26}
          duration={1}
          className="order-first mx-auto w-full max-w-[300px] lg:order-none lg:max-w-none"
        >
          <div className="bg-surface relative aspect-square w-full overflow-hidden rounded-full">
            <Image
              src="/images/logo.png"
              alt="Nathan Guianvarc'h"
              fill
              priority
              sizes="(max-width: 1024px) 300px, 420px"
              className="object-cover"
            />
            {/* Sinks the photo into the page instead of pasting it on top. */}
            <div
              aria-hidden
              className="from-bg pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-40"
            />
          </div>
        </Entry>
      </div>

      <Entry
        as="a"
        href="#work"
        aria-label="Scroll to work"
        y={0}
        delay={1.6}
        duration={1}
        className="text-ink-faint hover:text-ink absolute bottom-8 left-1/2 z-10 -translate-x-1/2 transition-colors"
      >
        <ArrowDown size={18} />
      </Entry>
    </section>
  );
}

/** Barely-there wash behind the hero. Monochrome, no brand colour. */
function Halo() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute top-[-30%] left-1/2 size-[70vw] max-w-[860px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: "var(--halo-a)" }}
      />
      <div
        className="absolute right-[-16%] bottom-[-20%] size-[42vw] max-w-[520px] rounded-full blur-[150px]"
        style={{ background: "var(--halo-b)" }}
      />
    </div>
  );
}
