"use client";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import Image from "next/image";

/**
 * Real screenshot when there is one; otherwise a quiet typographic panel
 * (name + main language) so nothing on the card is made up.
 */
export function ProjectVisual({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  if (!project.image) {
    return (
      <div
        className={cn(
          "bg-bg-subtle relative flex h-full w-full flex-col justify-between overflow-hidden p-6",
          className,
        )}
      >
        <span className="text-ink-faint font-mono text-[12px]">
          {project.stack[0]}
        </span>
        <span className="text-ink/[0.08] font-display text-[clamp(2.5rem,7vw,4rem)] leading-[0.95] font-bold tracking-tight">
          {project.name}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={project.image}
        alt={`${project.name} screenshot`}
        fill
        placeholder={typeof project.image === "string" ? "empty" : "blur"}
        sizes="(max-width: 768px) 100vw, 640px"
        className="object-cover object-center"
      />
    </div>
  );
}
