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
  siMariadb,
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
  siVuedotjs,
  siVuetify,
  siRadixui,
  siSpotify,
  siSpringboot,
  siFramer,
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
  siMariadb,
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
  siVuedotjs,
  siVuetify,
  siRadixui,
  siSpotify,
  siSpringboot,
  siFramer,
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

/** Project stack labels to icon names. Labels without an entry (Oracle, Vuex) get no icon. */
const stackIcons: Record<string, TechIconName> = {
  TypeScript: "siTypescript",
  "React Native": "siReact",
  React: "siReact",
  Expo: "siExpo",
  "Node.js": "siNodedotjs",
  "Next.js": "siNextdotjs",
  "Tailwind CSS": "siTailwindcss",
  Supabase: "siSupabase",
  Jest: "siJest",
  Bun: "siBun",
  Vite: "siVite",
  Docker: "siDocker",
  PHP: "siPhp",
  ".NET": "siDotnet",
  "C#": "siDotnet",
  "Vue 3": "siVuedotjs",
  Vuetify: "siVuetify",
  "Radix UI": "siRadixui",
  "Spotify API": "siSpotify",
  "Spring Boot": "siSpringboot",
  MariaDB: "siMariadb",
  Motion: "siFramer",
};

export function StackIcon({
  tech,
  className,
}: {
  tech: string;
  className?: string;
}) {
  const name = stackIcons[tech];
  return name ? <TechIcon name={name} className={className} /> : null;
}
