// ============================================================
// LAB CONFIG — interactive tools and demos (used in Week 4)
// ============================================================

export type LabStatus = "live" | "coming-soon" | "beta";
export type LabCategory = "tool" | "ai-demo" | "playground" | "research-note";

export interface LabItem {
  slug: string;
  title: string;
  description: string;
  status: LabStatus;
  category: LabCategory;
  tech: string[];
  usesBackend: boolean; // true = calls lab-api.cachewithme.in
}

export const labConfig = {
  items: [
    {
      slug: "jwt-decoder",
      title: "JWT Decoder",
      description:
        "Paste any JWT token to instantly decode its header, payload, and verify the signature. Runs entirely in your browser — nothing is sent to a server.",
      status: "live" as LabStatus,
      category: "tool" as LabCategory,
      tech: ["TypeScript", "Browser APIs"],
      usesBackend: false,
    },
    {
      slug: "cron-builder",
      title: "CRON Expression Builder",
      description:
        "Build and validate CRON expressions visually. See what your schedule runs and when the next 5 executions fire.",
      status: "live" as LabStatus,
      category: "tool" as LabCategory,
      tech: ["TypeScript", "cronstrue"],
      usesBackend: false,
    },
    {
      slug: "medical-note-summarizer",
      title: "Medical Note Summarizer",
      description:
        "Paste a clinical note and get a structured SOAP summary powered by AI. Built on the same pipeline as the clinical documentation system.",
      status: "coming-soon" as LabStatus,
      category: "ai-demo" as LabCategory,
      tech: ["FastAPI", "Python", "OpenAI"],
      usesBackend: true,
    },
  ] as LabItem[],

  filterTabs: [
    { label: "All", value: "all" },
    { label: "AI Demos", value: "ai-demo" },
    { label: "Tools", value: "tool" },
    { label: "Playgrounds", value: "playground" },
    { label: "Research Notes", value: "research-note" },
  ],

  // FastAPI backend — deployed to Railway
  apiBaseUrl: "https://lab-api.cachewithme.in",
} as const;