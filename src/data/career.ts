/**
 * Schools and jobs on one chronological spine. Schools sit above the line,
 * work below it, so the two tracks can be read independently or together.
 */
export type CareerEntry = {
  id: string;
  kind: "school" | "work";
  title: string;
  subtitle: string;
  period: string;
  /** Compact label for the timeline axis. */
  axis: string;
  location: string;
  logo: string;
  /** Luminance of the artwork itself, which decides the tile behind it. */
  logoTone: "dark" | "light";
  bullets?: string[];
  current?: boolean;
  needsReview?: boolean;
};

export const career: CareerEntry[] = [
  {
    id: "sfnd",
    kind: "school",
    title: "Saint François Notre Dame",
    subtitle: "Diplôme National du Brevet",
    period: "2015 to 2019",
    axis: "2015",
    location: "Lesneven",
    logo: "/images/logos/sfnd.png",
    logoTone: "dark",
  },
  {
    id: "ban",
    kind: "work",
    title: "Naval Air Station",
    subtitle: "Observation internship",
    period: "December 2018",
    axis: "2018",
    location: "Landivisiau",
    logo: "/images/logos/ban-landivisiau.png",
    logoTone: "dark",
    bullets: [
      "Migrated computers to Windows 10",
      "Set up computer networks",
      "Repaired hardware",
    ],
  },
  {
    id: "saint-sebastien",
    kind: "school",
    title: "Saint Sébastien",
    subtitle: "Baccalauréat STI2D, Digital Information Sciences",
    period: "2019 to 2022",
    axis: "2019",
    location: "Landerneau",
    logo: "/images/logos/les-2-rives.webp",
    logoTone: "light",
  },
  {
    id: "maison-leon-dev",
    kind: "work",
    title: "Maison Léon",
    subtitle: "Web developer intern",
    period: "July 2021",
    axis: "2021",
    location: "Brest",
    logo: "/images/logos/maison-leon.png",
    logoTone: "dark",
    bullets: ["Website development", "Database management"],
  },
  {
    id: "maison-leon-network",
    kind: "work",
    title: "Maison Léon",
    subtitle: "Network observation intern",
    period: "December 2021",
    axis: "2021",
    location: "Brest",
    logo: "/images/logos/maison-leon.png",
    logoTone: "dark",
    bullets: ["Observed how a company network runs day to day"],
  },
  {
    id: "charles-de-foucauld",
    kind: "school",
    title: "Charles de Foucauld",
    subtitle: "BTS SIO, SLAM specialisation",
    period: "2022 to 2024",
    axis: "2022",
    location: "Brest",
    logo: "/images/logos/charle-de-foucauld.svg",
    logoTone: "dark",
  },
  {
    id: "queguiner",
    kind: "work",
    title: "Quéguiner Group",
    subtitle: "IT intern",
    period: "May to June 2023",
    axis: "2023",
    location: "Landivisiau",
    logo: "/images/logos/queguiner.png",
    logoTone: "light",
    bullets: ["Built a time and activity management system on GLPI"],
  },
  {
    id: "eureden",
    kind: "work",
    title: "Eureden Group",
    subtitle: "Developer intern",
    period: "January to February 2024",
    axis: "2024",
    location: "Landerneau",
    logo: "/images/logos/eureden.png",
    logoTone: "light",
    bullets: ["Management interface for grain storage across typologies"],
  },
  {
    id: "cesi-bachelor",
    kind: "school",
    title: "CESI",
    subtitle: "Bachelor CDA, Application Development",
    period: "2024 to 2025",
    axis: "2024",
    location: "Guipavas",
    logo: "/images/logos/cesi.png",
    logoTone: "light",
  },
  {
    id: "cervval",
    kind: "work",
    title: "Cervval",
    subtitle: "Full-stack developer apprentice",
    period: "October 2024 to September 2025",
    axis: "2024",
    location: "Plouzané",
    logo: "/images/logos/cervval.png",
    logoTone: "dark",
    bullets: [
      "Web app to map and visualise complex network infrastructures at scale",
      "Optimised data accessibility as the node count grew",
      "Real-time navigation through the topology",
    ],
  },
  {
    id: "cesi-master",
    kind: "school",
    title: "CESI",
    subtitle: "Master MAALSI, IT Architecture & Software Applications",
    period: "2025 to 2027",
    axis: "2025",
    location: "Guipavas",
    logo: "/images/logos/cesi.png",
    logoTone: "light",
    current: true,
  },
  {
    id: "arkea",
    kind: "work",
    title: "Crédit Mutuel Arkéa",
    subtitle: "Software engineer apprentice",
    period: "September 2025 to September 2027",
    axis: "2025",
    location: "Brest",
    logo: "/images/logos/arkea.png",
    logoTone: "dark",
    current: true,
    // TODO(nathan): still no information on what you actually do here.
    bullets: ["→ Nathan: send me your missions and I'll write this properly"],
    needsReview: true,
  },
];

export const schools = career.filter((e) => e.kind === "school");
export const jobs = career.filter((e) => e.kind === "work");
