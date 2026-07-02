// ============================================================
// NAV CONFIG — navigation links and persistent CTA
// ============================================================

export const navConfig = {
  logo: "cachewithme.in",
  logoHref: "/",

  links: [
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "Lab", href: "/lab" },
    { label: "Stack", href: "/stack" },
    { label: "Journey", href: "/journey" },
  ],

  cta: {
    label: "Let's Talk →",
    href: "/connect",
  },

  // Set to false to hide Writing from nav until you publish a post
  showWritingIfEmpty: false,
} as const;