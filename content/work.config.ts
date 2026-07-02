// ============================================================
// WORK CONFIG — projects shown on /work (fill before Week 3)
// ============================================================

export type ProjectStatus = "live" | "coming-soon" | "wip" | "archived";
export type ProjectCategory =
  | "product"
  | "ai-ml"
  | "healthcare"
  | "open-source"
  | "architecture";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  featured: boolean;
  categories: ProjectCategory[];
  tech: string[];
  year: number;
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  coverImage?: string; // place at public/images/work/[slug].png
}

export const workConfig = {
  // Slug of the project shown in the featured card at top of /work
  featuredSlug: "medsum",

  projects: [
    {
      slug: "medsum",
      title: "MedSum — AI Medical Scribe",
      tagline: "PLACEHOLDER — one-line pitch for MedSum",
      description:
        "PLACEHOLDER — describe what MedSum does, the problem it solves, and its impact. 2-3 sentences.",
      status: "live" as ProjectStatus,
      featured: true,
      categories: ["product", "ai-ml", "healthcare"] as ProjectCategory[],
      tech: ["PLACEHOLDER_TECH_1", "PLACEHOLDER_TECH_2", "PLACEHOLDER_TECH_3"],
      year: 2024,
      links: {
        live: "PLACEHOLDER_LIVE_URL", // remove if no public URL
        caseStudy: "/work/medsum",
      },
      coverImage: "/images/work/medsum.png", // PLACEHOLDER — add screenshot
    },
    {
      slug: "project-2",
      title: "PLACEHOLDER — Project 2 Name",
      tagline: "PLACEHOLDER — one-line pitch",
      description: "PLACEHOLDER — describe this project in 2-3 sentences.",
      status: "coming-soon" as ProjectStatus,
      featured: false,
      categories: ["product"] as ProjectCategory[],
      tech: ["PLACEHOLDER"],
      year: 2024,
      links: {},
      coverImage: undefined,
    },
    {
      slug: "project-3",
      title: "PLACEHOLDER — Project 3 Name",
      tagline: "PLACEHOLDER — one-line pitch",
      description: "PLACEHOLDER — describe this project in 2-3 sentences.",
      status: "coming-soon" as ProjectStatus,
      featured: false,
      categories: ["product"] as ProjectCategory[],
      tech: ["PLACEHOLDER"],
      year: 2023,
      links: {},
      coverImage: undefined,
    },
    {
      slug: "project-4",
      title: "PLACEHOLDER — Project 4 Name",
      tagline: "PLACEHOLDER — one-line pitch",
      description: "PLACEHOLDER — describe this project in 2-3 sentences.",
      status: "coming-soon" as ProjectStatus,
      featured: false,
      categories: ["product"] as ProjectCategory[],
      tech: ["PLACEHOLDER"],
      year: 2023,
      links: {},
      coverImage: undefined,
    },
  ] as Project[],

  filterTabs: [
    { label: "All", value: "all" },
    { label: "Products", value: "product" },
    { label: "AI/ML", value: "ai-ml" },
    { label: "Healthcare", value: "healthcare" },
    { label: "Open Source", value: "open-source" },
    { label: "Architecture", value: "architecture" },
  ],
} as const;