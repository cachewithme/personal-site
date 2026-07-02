// ============================================================
// SITE CONFIG — global settings used across the whole site
// Update social links before launch
// ============================================================

export const siteConfig = {
  name: "Abhishek",
  tagline: "Let's Cache In..",
  url: "https://cachewithme.in",
  description:
    "Backend engineer building AI-powered systems that scale and ship. 6 years turning complex requirements into production-ready backends.",

  social: {
    twitter: "https://x.com/cacheWithMe",
    github: "https://github.com/PLACEHOLDER_YOUR_GITHUB_USERNAME", // <-- fill in
    linkedin: "https://linkedin.com/in/PLACEHOLDER_YOUR_LINKEDIN_SLUG", // <-- fill in
    email: "developers@amritaelearning.org", // <-- swap to personal email if preferred
  },

  status: {
    badge: "Open to opportunities",
    badgeColor: "green" as "green" | "yellow" | "red" | "gray",
    company: "Amrita E-learning",
    location: "India",
  },

  // Default OG image — place at public/og-image.png (1200×630px)
  ogImage: "/og-image.png",
} as const;