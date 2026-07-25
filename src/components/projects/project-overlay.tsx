"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Pin, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { recapSpring } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { parseEmphasis } from "@/lib/copy";
import { useReduced } from "@/lib/use-reduced";
import { StackIcon } from "@/components/tech-icon";
import { ProjectVisual } from "./project-visual";

export function ProjectOverlay({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReduced();

  // Freeze the page, move focus in, and put it back where it came from.
  useEffect(() => {
    lockScroll();
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    return () => {
      unlockScroll();
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables?.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto overscroll-contain p-4 sm:p-6">
      <motion.div
        className="bg-bg/80 fixed inset-0 backdrop-blur-md"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`overlay-title-${project.id}`}
        initial={reduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.14 } }}
        className="bg-surface-raised relative my-auto w-full max-w-4xl overflow-hidden rounded-[28px] shadow-2xl"
        transition={recapSpring}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="bg-bg/70 hover:bg-bg absolute cursor-pointer top-4 right-4 z-10 grid size-9 place-items-center rounded-[14px] backdrop-blur transition-colors"
        >
          <X size={16} />
        </button>

        <div className="bg-bg-subtle relative aspect-video w-full">
          <ProjectVisual project={project} />
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-9">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 text-[11px] tracking-wide whitespace-nowrap">
              <div className="text-ink-faint flex flex-wrap items-center gap-x-3">
                {project.pinned ? (
                  <Pin
                    aria-label="Pinned on GitHub"
                    className="size-3.5 -rotate-45"
                  />
                ) : null}
                <span>{project.context}</span>
                <span aria-hidden>·</span>
                <span>{project.year}</span>
              </div>
              {project.selfHosted || project.status ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.selfHosted ? (
                    <span className="bg-success-soft text-success rounded-[8px] px-2 py-0.5 font-medium">
                      Self hosted
                    </span>
                  ) : null}
                  {project.status ? (
                    <span className="bg-warm-soft text-warm rounded-[8px] px-2 py-0.5 font-medium">
                      {project.status}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>

            <h3
              id={`overlay-title-${project.id}`}
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {project.name}
            </h3>

            <p className="text-ink-muted text-lg leading-snug">
              {project.tagline}
            </p>
          </div>

          {project.readme ? (
            <section className="border-line flex flex-col gap-5 border-t pt-8">
              <h4 className="text-ink-faint text-[11px] font-semibold tracking-[0.14em] uppercase">
                README
              </h4>
              <div
                className="readme"
                dangerouslySetInnerHTML={{ __html: project.readme }}
              />
            </section>
          ) : (
            <div className="flex flex-col gap-4">
              {project.description.map((paragraph, i) => (
                <p key={i} className="text-ink-muted leading-relaxed">
                  {parseEmphasis(paragraph).map((token, j) =>
                    token.em ? (
                      <span key={j} className="text-ink font-medium">
                        {token.text}
                      </span>
                    ) : (
                      <span key={j}>{token.text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
          )}

          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="bg-surface text-ink-muted flex items-center gap-2 rounded-[10px] px-3 py-1 text-[12px]"
              >
                <StackIcon tech={tech} className="size-3.5" />
                {tech}
              </li>
            ))}
          </ul>

          {project.links.length ? (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="bg-solid text-solid-ink inline-flex items-center gap-1.5 rounded-[20px] px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
                >
                  {link.label === "Live site" ? "Site" : link.label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
