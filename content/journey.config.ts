// ============================================================
// JOURNEY CONFIG — career timeline + education (fill before Week 3)
// Use "YYYY-MM" format for all dates
// ============================================================

import { siteConfig } from "./site.config";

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
      organization: siteConfig.status.company,
      location: siteConfig.status.location,
      startDate: "2023-03",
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
    {
      type: "work" as const,
      title: "Software Engineer",
      organization: "Samsung",
      location: "India",
      startDate: "2013-06",
      endDate: "2016-04",
      current: false,
      description:
        "Developed core Android system apps shipped on Samsung flagship devices. Worked across Android 4.3, 4.4, and 4.5 on the Clock app (Alarm, World Clock, Stopwatch, Timer) and Calculator, targeting models including Galaxy S4, S5, and multiple tablet form factors.",
      highlights: [
        "Built and maintained Clock app with 4 modules — Alarm, World Clock, Stopwatch, and Timer — across Android 4.3–4.5",
        "Shipped Calculator app on Galaxy S4, S5, and Samsung tablet lineup",
        "Worked on system-level Android development targeting multiple screen sizes and hardware configurations",
      ],
      tech: ["Android", "Java", "Android SDK"],
    },
    {
      type: "education" as const,
      title: "B.Tech, Computer Science & Engineering",
      organization: "NIT Jamshedpur",
      location: "Jamshedpur, Jharkhand",
      startDate: "2009",
      endDate: "2013",
      current: false,
      description: "PLACEHOLDER — brief note about your degree or specialisation.",
    },
  ] as TimelineItem[],

  // Resume PDF — place at public/files/resume.pdf before Week 3
  resumePdf: "/files/resume.pdf",
  resumeLastUpdated: "PLACEHOLDER — e.g. June 2025",
} as const;