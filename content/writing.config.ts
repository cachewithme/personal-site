// ============================================================
// WRITING CONFIG — blog settings (used in Week 5)
// ============================================================

export type PostCategory =
  | "system-design"
  | "ai-engineering"
  | "healthcare-tech"
  | "career-craft";

export const writingConfig = {
  // Set to true once you publish your first post
  showIfEmpty: false,

  cadence: "monthly",

  categories: [
    { label: "All", value: "all" },
    { label: "System Design", value: "system-design" },
    { label: "AI & Engineering", value: "ai-engineering" },
    { label: "Healthcare Tech", value: "healthcare-tech" },
    { label: "Career & Craft", value: "career-craft" },
  ],

  postsPerPage: 10,
  showReadingTime: true,

  // {title} and {url} are replaced at runtime
  tweetTemplate: '"{title}" by @cacheWithMe\n\n{url}',
} as const;