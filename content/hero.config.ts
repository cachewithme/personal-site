// ============================================================
// HERO CONFIG — homepage hero section (fill before Week 2)
// ============================================================

export const heroConfig = {
  greeting: "Hi, I'm Abhishek",

  // Main <h1> — keep under 80 chars for best rendering
  headline: "Backend Engineer building AI-powered\nsystems that scale and ship.",

  // Supporting text — 1-2 sentences
  subheadline:
    "6 years turning complex requirements into production-ready backends. Currently at Amrita Vishwa Vidyapeetham, Faridabad, building medical AI systems.",

  primaryCta: { label: "See My Work →", href: "/work" },
  secondaryCta: { label: "Let's Talk", href: "/connect" },

  status: {
    company: "Amrita Vishwa Vidyapeetham, Faridabad",
    location: "India",
    badge: "Open to opportunities",
    badgeColor: "green" as "green" | "yellow" | "red" | "gray",
  },

  // Profile photo — add your photo at public/images/avatar.jpg
  // Recommended: square crop, minimum 400×400px
  avatar: "/images/profile_pic.png",
} as const;