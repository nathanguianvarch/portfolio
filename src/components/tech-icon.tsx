import {
  siArduino,
  siBun,
  siDocker,
  siDotnet,
  siExpo,
  siFigma,
  siGit,
  siGithub,
  siJest,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";
import { cn } from "@/lib/utils";

/**
 * Named imports only, so the bundler drops the ~3000 icons we don't use.
 * Paths render in currentColor to stay monochrome in both themes.
 */
const icons = {
  siArduino,
  siBun,
  siDocker,
  siDotnet,
  siExpo,
  siFigma,
  siGit,
  siGithub,
  siJest,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
} as const;

export type TechIconName = keyof typeof icons;

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const icon = icons[name as TechIconName];
  if (!icon) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-6 fill-current", className)}
      aria-hidden
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}
