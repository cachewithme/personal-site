// ============================================================
// CONNECT CONFIG — /connect page intent cards (Week 4)
// Update LinkedIn URL before launch
// ============================================================

export interface ConnectIntent {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: string; // lucide-react icon name
}

export const connectConfig = {
  headline: "Let's build something together.",
  subheadline:
    "I'm selective about what I take on — but if any of these sound like you, I'd love to hear from you.",

  intents: [
    {
      id: "hiring",
      title: "You're hiring a backend engineer",
      description:
        "Open to senior / staff backend roles focused on AI-powered systems, healthcare tech, or platform engineering.",
      cta: "View my resume →",
      href: "/journey#resume",
      icon: "Briefcase",
    },
    {
      id: "collaborate",
      title: "You want to collaborate on a project",
      description:
        "Building something interesting in AI or healthcare? Open to part-time consulting and technical co-founder conversations.",
      cta: "Reach out on LinkedIn →",
      href: "https://linkedin.com/in/PLACEHOLDER_LINKEDIN_SLUG", // PLACEHOLDER
      icon: "Users",
    },
    {
      id: "discuss",
      title: "You want to discuss tech or career",
      description:
        "Happy to chat backend architecture, career transitions, or the AI landscape. Find me on X where I share what I'm learning.",
      cta: "Find me on X →",
      href: "https://x.com/cacheWithMe",
      icon: "MessageCircle",
    },
    {
      id: "email",
      title: "Just want to say hi",
      description:
        "Genuine hellos are always welcome. If you've read something I wrote or used a Lab tool and want to share feedback, that makes my day.",
      cta: "Send an email →",
      href: "mailto:developers@amritaelearning.org", // PLACEHOLDER — swap to personal email
      icon: "Mail",
    },
  ] as ConnectIntent[],

  responseTime: "I usually respond within 48 hours.",
} as const;