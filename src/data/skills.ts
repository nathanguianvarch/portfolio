/**
 * Two tiers on purpose. The core stack gets the big treatment, everything
 * that's real but secondary gets a pill.
 */

export type CoreSkill = {
  name: string;
  /** simple-icons export name, e.g. siTypescript. */
  icon: string;
  /** Two or three short lines, Alcove-style. */
  caption: string;
};

export const coreSkills: CoreSkill[] = [
  { name: "TypeScript", icon: "siTypescript", caption: "Types as\ndesign" },
  { name: "React", icon: "siReact", caption: "Interfaces\nthat compose" },
  { name: "Node.js", icon: "siNodedotjs", caption: "APIs and\nrealtime" },
  { name: "Tailwind CSS", icon: "siTailwindcss", caption: "Design systems\nin CSS" },
  { name: "PostgreSQL", icon: "siPostgresql", caption: "Schemas that\nprevent bugs" },
  { name: "React Native", icon: "siReact", caption: "Mobile apps,\niOS and Android" },
];

export type SecondarySkill = { name: string; icon: string };

export const secondarySkills: SecondarySkill[] = [
  { name: "Expo", icon: "siExpo" },
  { name: "Supabase", icon: "siSupabase" },
  { name: "Docker", icon: "siDocker" },
  { name: "MySQL", icon: "siMysql" },
  { name: "Git", icon: "siGit" },
  { name: "Jest", icon: "siJest" },
  { name: "Bun", icon: "siBun" },
  { name: "Vite", icon: "siVite" },
  { name: ".NET / C#", icon: "siDotnet" },
  { name: "Arduino", icon: "siArduino" },
  { name: "Figma", icon: "siFigma" },
  { name: "Postman", icon: "siPostman" },
];

/** Feeds the background marquee. */
export const marqueeSkills = [
  ...coreSkills.map((s) => s.name),
  ...secondarySkills.map((s) => s.name),
];
