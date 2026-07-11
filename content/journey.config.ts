// ============================================================
// JOURNEY CONFIG — career timeline + education (fill before Week 3)
// Use "YYYY-MM" format for all dates
// ============================================================

export interface TimelineItem {
  type: "work" | "education" | "milestone";
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string;
  highlights?: string[];
  tech?: string[];
}

export const journeyConfig = {
  summary:
    "PLACEHOLDER — 2-3 sentences about your professional journey. What kind of engineer are you? What drives you? What connects your 6 years of experience?",

  timeline: [
    {
      type: "work" as const,
      title: "Software Engineer",
      organization: "Amrita Vishwa Vidyapeetham, Faridabad",
      location: "India",
      startDate: "PLACEHOLDER_START_YEAR_MONTH", // e.g. "2022-06"
      endDate: undefined,
      current: true,
      description:
        "PLACEHOLDER — describe your role, the product you work on, your team, and what you own. 2-3 sentences.",
      highlights: [
        "PLACEHOLDER — key achievement 1 (add numbers if possible, e.g. reduced latency by 40%)",
        "PLACEHOLDER — key achievement 2",
        "PLACEHOLDER — key achievement 3",
      ],
      tech: ["PLACEHOLDER_TECH_1", "PLACEHOLDER_TECH_2"],
    },
    // PLACEHOLDER — add previous work experience here (copy the block above)
    {
      type: "work" as const,
      title: "PLACEHOLDER — Previous Role",
      organization: "PLACEHOLDER — Previous Company",
      location: "PLACEHOLDER — City, India",
      startDate: "PLACEHOLDER_START_YEAR_MONTH",
      endDate: "PLACEHOLDER_END_YEAR_MONTH",
      current: false,
      description: "PLACEHOLDER — describe this role.",
      highlights: [
        "PLACEHOLDER — achievement",
        "PLACEHOLDER — achievement",
      ],
      tech: ["PLACEHOLDER"],
    },
    // PLACEHOLDER — add education below
    {
      type: "education" as const,
      title: "PLACEHOLDER — Degree (e.g. B.Tech Computer Science)",
      organization: "PLACEHOLDER — University Name",
      location: "PLACEHOLDER — City, India",
      startDate: "PLACEHOLDER_START_YEAR_MONTH",
      endDate: "PLACEHOLDER_END_YEAR_MONTH",
      current: false,
      description: "PLACEHOLDER — brief note about your degree or specialisation.",
    },
  ] as TimelineItem[],

  // Resume PDF — place at public/files/resume.pdf before Week 3
  resumePdf: "/files/resume.pdf",
  resumeLastUpdated: "PLACEHOLDER — e.g. June 2025",
} as const;