"use client";

import { SectionHeading } from "@/components/section-heading";
import { career, type CareerEntry } from "@/data/career";
import { useMediaQuery } from "@/lib/use-media-query";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * One chronological spine, read left to right: schools above the line, work
 * below it. On desktop the section pins and vertical scroll drives the
 * horizontal travel 1:1; on touch it's a normal swipeable strip, which is
 * what people expect there anyway.
 */
export function Career() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [distance, setDistance] = useState(0);
  const reduced = useReduced();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pinned = isDesktop && !reduced;

  // How far the track has to travel for its last card to reach the right edge.
  useEffect(() => {
    // Nothing to measure when the strip scrolls natively - and the stale
    // value is never read, since `distance` is only used while pinned.
    if (!pinned) return;

    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smoothing the progress, not the page scroll - the wheel stays native.
  const eased = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    mass: 0.4,
  });

  const x = useTransform(eased, [0, 1], [0, -distance]);
  const progressWidth = useTransform(eased, [0, 1], ["0%", "100%"]);

  const heading = (
    <div className="mx-auto w-full max-w-6xl shrink-0 px-6">
      <SectionHeading
        label="Career"
        title="Eight years, one line."
        intro={
          <p className="text-ink-muted text-base sm:text-lg">
            Schools above, work below. It ran in parallel the whole way.
          </p>
        }
      />
    </div>
  );

  return (
    <section
      id="career"
      className={cn("relative", pinned ? "pt-28" : "py-28 sm:py-36")}
    >
      {/* The heading lives outside the pinned frame: on a short window it
          would eat the height the two rows of cards need, and they got
          clipped. It scrolls away, then the frame pins with only the track. */}
      {heading}

      <div
        ref={sectionRef}
        className="relative"
        // 1px of page scroll = 1px of horizontal travel, plus one screen to pin.
        style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      >
        <div
          className={cn(
            "flex flex-col overflow-hidden",
            // pt clears the fixed header; pb leaves room for the progress bar.
            pinned
              ? "sticky top-0 h-[100svh] pt-24 pb-8 [@media(max-height:700px)]:pt-[84px] [@media(max-height:700px)]:pb-5"
              : "",
          )}
        >
          {/* min-h-0 + flex-1 lets this row absorb the leftover height and
            centre the track inside it, instead of auto margins pushing the
            track back up over the heading when space runs short. */}
          <div
            className={cn(
              "flex min-h-0 flex-1 items-center",
              pinned ? "overflow-hidden" : "mt-12",
            )}
          >
            <div
              ref={viewportRef}
              className={cn(
                "relative w-full",
                !pinned && "no-scrollbar snap-x snap-mandatory overflow-x-auto",
              )}
            >
              <motion.div
                ref={trackRef}
                style={pinned ? { x } : undefined}
                className="relative flex w-max items-stretch gap-5 px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2))]"
              >
                {/* The spine itself, running the full length of the track. */}
                <span
                  aria-hidden
                  className="bg-line-strong absolute top-1/2 right-0 left-0 h-px"
                />

                {career.map((entry) => (
                  <Item key={entry.id} entry={entry} pinned={pinned} />
                ))}
              </motion.div>
            </div>
          </div>

          {pinned ? (
            <div className="mx-auto mt-4 w-full max-w-6xl shrink-0 px-6">
              <div className="bg-surface relative h-1.5 w-full overflow-hidden rounded-full">
                <motion.span
                  className="bg-ink absolute inset-y-0 left-0 block rounded-full"
                  style={{ width: progressWidth }}
                />
              </div>
              <p className="text-ink-muted mt-3.5 text-[14px] font-medium">
                2015 to 2027 · keep scrolling
              </p>
            </div>
          ) : (
            <p className="text-ink-muted mt-6 px-6 text-[14px] font-medium">
              Swipe to travel through the years →
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Item({ entry, pinned }: { entry: CareerEntry; pinned: boolean }) {
  const isSchool = entry.kind === "school";

  // No entrance animation here on purpose: the horizontal travel already
  // reveals each card, and fading them in would fight it.
  return (
    <article
      className={cn(
        "relative grid w-[300px] shrink-0 grid-rows-[1fr_0px_1fr] sm:w-[340px]",
        !pinned && "snap-center",
      )}
    >
      {/* Top half: school card, or spacer keeping the line centred. */}
      <div className="flex min-h-[190px] items-end justify-center pb-6 [@media(max-height:700px)]:pb-4">
        {isSchool ? <Card entry={entry} /> : null}
      </div>

      {/* The graduation mark: the year sits *on* the spine and masks it,
          with a short connector running out to the card. */}
      <div className="relative flex h-0 items-center justify-center">
        <span
          className={cn(
            "bg-bg relative z-10 rounded-full px-2.5 text-[12px] font-semibold tracking-wide",
            entry.current ? "text-warm" : "text-ink-faint",
          )}
        >
          {entry.axis}
        </span>
        <span
          className={cn(
            "bg-line-strong absolute w-px",
            isSchool ? "bottom-0 h-7" : "top-0 h-7",
          )}
        />
      </div>

      {/* Bottom half: work card. */}
      <div className="flex min-h-[190px] items-start justify-center pt-6 [@media(max-height:700px)]:pt-4">
        {isSchool ? null : <Card entry={entry} />}
      </div>
    </article>
  );
}

function Card({ entry }: { entry: CareerEntry }) {
  return (
    <div className="bg-surface hover:bg-surface-hover flex w-full flex-col gap-3 rounded-[22px] p-5 transition-colors">
      <div className="flex items-center gap-3">
        {/* The tile is fixed, not themed: these logos are white or near-black
            artwork, so following the page theme makes half of them vanish. */}
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center overflow-hidden rounded-[14px]",
            entry.logoTone === "light" ? "bg-[#17171a]" : "bg-white",
          )}
        >
          <Image
            src={entry.logo}
            alt=""
            width={44}
            height={44}
            className="size-full object-contain p-1.5"
          />
        </span>

        <span
          className={cn(
            "rounded-[10px] px-2.5 py-1 text-[12px] font-semibold",
            entry.kind === "school"
              ? "bg-ink/10 text-ink-muted"
              : "bg-warm-soft text-warm",
          )}
        >
          {entry.kind === "school" ? "Education" : "Work"}
        </span>
      </div>

      <div>
        <h3 className="text-[19px] leading-tight font-bold">{entry.title}</h3>
        <p className="text-ink-muted mt-1.5 text-[15px] leading-snug">
          {entry.subtitle}
        </p>
      </div>

      <p className="text-ink-faint mt-auto text-[13px] font-medium">
        {entry.period} · {entry.location}
      </p>
    </div>
  );
}
