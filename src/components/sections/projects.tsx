"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { ArrowRight, Globe, Pin } from "lucide-react";
import { StackIcon } from "@/components/tech-icon";
import { GithubIcon, GitlabIcon } from "@/components/brand-icons";
import type { Project } from "@/data/projects";
import { scrollIn } from "@/components/motion/scroll-in";
import { useReduced } from "@/lib/use-reduced";
import { SectionHeading } from "@/components/section-heading";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ProjectOverlay } from "@/components/projects/project-overlay";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = projects.find((p) => p.id === openId);

  return (
    <section id="work" className="px-6 py-28 sm:py-36">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          label="Selected work"
          title="Things I built, and why."
          intro={
            <p className="text-ink-muted text-lg">
              {projects.length} projects read live from my public GitHub. Open
              one for details.
            </p>
          }
        />

        <div className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Card
              key={project.id}
              project={project}
              index={i}
              onOpen={setOpenId}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <ProjectOverlay project={open} onClose={() => setOpenId(null)} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function Card({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (id: string) => void;
}) {
  const reduced = useReduced();
  const { Shell, props } = scrollIn(reduced, "article", {
    y: 12,
    spring: true,
    delay: (index % 3) * 0.045,
  });
  const source = project.links.find((l) => l.label === "Source");
  const onGitlab = source
    ? new URL(source.href).hostname === "gitlab.com"
    : false;
  const live = project.links.find((l) => l.label === "Live site");

  return (
    <Shell
      {...props}
      className="bg-surface hover:bg-surface-hover ring-ink/40 group flex flex-col overflow-hidden has-[button:focus-visible]:ring-2 rounded-[28px] transition-colors"
    >
      <div className="bg-bg-subtle relative aspect-video w-full">
        <ProjectVisual project={project} />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-col gap-2 text-[12px] whitespace-nowrap">
          <div className="text-ink-faint flex flex-wrap items-center gap-x-2 font-semibold">
            {project.pinned ? (
              <Pin
                aria-label="Pinned on GitHub"
                className="size-3.5 shrink-0 -rotate-45"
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

        <h3 className="text-[1.3rem] leading-tight font-bold">
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="cursor-pointer text-left outline-none"
          >
            {project.name}
          </button>
        </h3>

        <p className="text-ink-muted text-[14px] leading-snug">
          {project.tagline}
        </p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="bg-ink/[0.06] text-ink-muted dark:bg-ink/10 flex items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-[11px] font-medium"
            >
              <StackIcon tech={tech} className="size-3" />
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between px-6 pb-5 text-[14px] font-semibold">
        <button
          type="button"
          onClick={() => onOpen(project.id)}
          aria-label={`Open ${project.name}`}
          className="text-ink inline-flex cursor-pointer items-center gap-1.5 outline-none"
        >
          Details
          <ArrowRight
            size={15}
            strokeWidth={2.25}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
        <div className="flex items-center gap-4">
          {live ? (
            <a
              href={live.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} live site`}
              className="text-ink-muted hover:text-ink inline-flex cursor-pointer items-center gap-1.5 transition-colors"
            >
              <Globe className="size-4" />
              Site
            </a>
          ) : null}
          {source ? (
            <a
              href={source.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} source on ${onGitlab ? "GitLab" : "GitHub"}`}
              className="text-ink-muted hover:text-ink inline-flex cursor-pointer items-center gap-1.5 transition-colors"
            >
              {onGitlab ? (
                <GitlabIcon className="size-4" />
              ) : (
                <GithubIcon className="size-4" />
              )}
              Source
            </a>
          ) : null}
        </div>
      </div>
    </Shell>
  );
}
