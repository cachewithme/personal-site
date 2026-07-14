# cachewithme.in — Personal Portfolio

Personal brand site built with Next.js 14 (App Router), TypeScript, Tailwind CSS.

---

## Development

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # lint check
```

---

## Content Update Guide

All content lives in `content/*.config.ts` or `content/posts/*.mdx`.  
**You never need to touch the page components** for routine updates.

---

### Adding a New Blog Post

1. Create a new file in `content/posts/` named `your-post-slug.mdx`

```
content/posts/your-post-slug.mdx
```

2. Start the file with frontmatter:

```mdx
---
title: "Your Post Title"
date: "2025-08-01"
description: "One sentence that appears in the post card and OG meta."
category: "ai-engineering"
tags: ["python", "backend"]
---

Your post content here in Markdown...
```

**Valid categories:** `ai-engineering` · `system-design` · `healthcare-tech` · `career-craft`

3. That's it. The post auto-appears on `/writing` and gets its own page at `/writing/your-post-slug`. The sitemap updates on next deploy.

**Reading time** is calculated automatically (200 wpm).  
**OG image** is auto-generated from the title via `/og?title=...`.

---

### Updating Personal Info (name, email, employer, social links)

Single source of truth: **`content/site.config.ts`**

```ts
export const siteConfig = {
  social: {
    email: "...",        // used in /connect email card
    twitter: "...",      // used in /connect + post share links
    linkedin: "...",     // update PLACEHOLDER_YOUR_LINKEDIN_SLUG
    github: "...",
  },
  status: {
    company: "...",      // synced to hero, journey, connect
    badge: "...",        // e.g. "Open to opportunities" / "Not looking"
    badgeColor: "green", // green | yellow | red | gray
  },
};
```

Changes here propagate to the Hero section, Journey timeline, Connect page, and footer automatically.

---

### Adding / Updating a Work Project

Edit **`content/work.config.ts`** — add an entry to the `projects` array:

```ts
{
  slug: "my-project",           // becomes the URL: /work/my-project
  title: "Project Name",
  tagline: "One-line pitch",
  description: "2-3 sentences.",
  status: "live",               // live | coming-soon | wip | archived
  featured: false,
  categories: ["product"],      // product | ai-ml | healthcare | open-source | architecture
  tech: ["Python", "FastAPI"],
  year: 2025,
  links: {
    live: "https://...",        // optional
    github: "https://...",      // optional
    caseStudy: "/work/my-project",
  },
  coverImage: "/images/work/my-project.png", // place image in public/images/work/
}
```

To make it the **featured project** (big card at top of /work), set `featuredSlug: "my-project"` at the top of the config and `featured: true` on the project.

---

### Adding a Lab Tool

Edit **`content/lab.config.ts`**:

```ts
{
  slug: "my-tool",
  title: "Tool Name",
  description: "What it does.",
  status: "live",           // live | coming-soon | beta
  category: "tool",         // tool | ai-demo | playground | research-note
  tech: ["TypeScript"],
  usesBackend: false,
}
```

Then create the page at `src/app/lab/my-tool/page.tsx`.  
If it's a standalone tool (like jwt-decoder or cron-builder), add `"my-tool"` to the `SPECIFIC_PAGES` array in `src/app/lab/[slug]/page.tsx` so the fallback page doesn't conflict.

---

### Updating Your Career / Journey

Edit **`content/journey.config.ts`**:

- **Current role dates** → change `startDate` (format: `"YYYY-MM"`)
- **Add a previous role** → copy the work block and fill in `title`, `organization`, `startDate`, `endDate`, `description`, `highlights`, `tech`
- **Add education** → copy the education block
- **Resume** → drop your PDF at `public/files/resume.pdf` and update `resumeLastUpdated`

---

### Updating Your Stack

Edit **`content/stack.config.ts`** — add items under any category or add a new category entirely. Proficiency options: `"expert"` · `"proficient"` · `"learning"`.

The `uses` section (editor, terminal, font, etc.) is also in the same file.

---

### Updating the Connect Page

Edit **`content/connect.config.ts`** — each intent card has a `title`, `description`, `cta`, `href`, and `icon` (Lucide icon name).

Email and Twitter links are pulled from `site.config.ts` automatically — update them there.

---

### Changing the LinkedIn URL

In **`content/site.config.ts`**, replace `PLACEHOLDER_YOUR_LINKEDIN_SLUG` with your actual slug:

```ts
linkedin: "https://linkedin.com/in/your-actual-slug",
```

This flows through to the Connect page collaborate card automatically.

---

### Deploy

Every push to `master` triggers an automatic Vercel deploy.  
To preview before pushing: `npm run build` — if it passes locally, it'll pass on Vercel.

```bash
git add content/posts/my-new-post.mdx
git commit -m "Writing: add post on X"
git push
```

---

## Project Structure (quick reference)

```
content/
  posts/          ← MDX blog posts (add new posts here)
  site.config.ts  ← single source of truth for personal info
  hero.config.ts  ← homepage hero text
  work.config.ts  ← projects
  lab.config.ts   ← lab tools
  journey.config.ts ← career timeline
  stack.config.ts ← tech stack
  connect.config.ts ← contact page
  writing.config.ts ← blog settings (categories, cadence)

src/
  app/            ← Next.js pages (don't edit for content changes)
  components/     ← UI components
  lib/
    posts.ts      ← MDX filesystem utilities
    utils.ts      ← cn() helper
```