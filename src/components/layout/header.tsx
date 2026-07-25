"use client";

import { ButtonLink } from "@/components/ui/button";
import { site } from "@/data/site";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { LiquidGlass } from "./liquid-glass";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReduced();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setCondensed(latest > 40);
  });

  // A motion element that mounted with `initial` applied keeps those styles
  // until an animation runs. Under reduced motion no animation ever runs, so
  // the header has to be a plain element - otherwise it stays invisible.
  const Shell = reduced ? "header" : motion.header;
  const entry = reduced
    ? {}
    : {
        initial: { y: -80, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { duration: 0.9, ease: ease.outExpo, delay: 0.2 },
      };

  return (
    <>
      <Shell
        {...entry}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6"
      >
        <nav
          className="relative isolate flex w-full max-w-5xl items-center justify-between gap-4 rounded-[24px] px-3 py-2 sm:px-3.5"
        >
          <LiquidGlass visible={condensed} radius={24} />
          <a href="#top" className="flex items-center gap-2.5 pl-0.5">
            <span className="bg-surface relative size-8 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/images/logo.png"
                alt=""
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
            <span className="hidden text-[14px] font-semibold sm:inline">
              {site.name}
            </span>
          </a>

          <div className="hidden items-center gap-0.5 md:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-ink/80 hover:text-ink hover:bg-surface rounded-[14px] px-3 py-1.5 text-[14px] font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ButtonLink
              href="#contact"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Get in touch
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="bg-surface grid size-9 place-items-center rounded-[14px] md:hidden"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </Shell>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-bg/95 fixed inset-0 z-40 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-3">
              {[...site.nav, { label: "Get in touch", href: "#contact" }].map(
                (item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * i,
                      ease: ease.outExpo,
                      duration: 0.5,
                    }}
                    className="text-4xl font-bold tracking-tight"
                  >
                    {item.label}
                  </motion.a>
                ),
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
