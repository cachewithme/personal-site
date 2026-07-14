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
  featuredSlug: "AI Medical Scribe",

  projects: [
    {
      slug: "AI Medical Scribe",
      title: "AI Medical Scribe",
      tagline: "AI-powered scribe that converts clinical conversations into structured SOAP notes",
      description:
        "Voice-first clinical documentation platform deployed across hospitals in India. Processes real-time audio, generates structured SOAP notes, and integrates with existing hospital workflows — reducing manual documentation effort significantly.",
      status: "live" as ProjectStatus,
      featured: true,
      categories: ["product", "ai-ml", "healthcare"] as ProjectCategory[],
      tech: ["Python", "FastAPI", "Flutter", "OpenAI", "WebSockets"],
      year: 2024,
      links: {
        caseStudy: "/work/ai-medical-scribe",
      },
      coverImage: "/images/work/ai-medical-scribe.png", // PLACEHOLDER — add screenshot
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