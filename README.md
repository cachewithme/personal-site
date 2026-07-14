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

---

## SEO Implementation

### What was implemented and why

#### 1. Meta tags — title, description, OpenGraph, Twitter Card
**Where:** `src/app/layout.tsx` (global) + per-page `metadata` exports + `generateMetadata` on dynamic routes.

Every page has a unique `<title>` and `<meta name="description">`. The title template (`%s | cachewithme.in`) ensures sub-pages show as "Writing | cachewithme.in" rather than the default. OpenGraph tags control how the link looks when shared on LinkedIn, Slack, WhatsApp. Twitter Card gives a large image preview on X.

**Benefit:** Controls your SERP snippet. A well-written description is the difference between someone clicking and scrolling past.

---

#### 2. `metadataBase` + canonical URL
**Where:** `src/app/layout.tsx`

```ts
metadataBase: new URL("https://cachewithme.in")
alternates: { canonical: siteConfig.url }
```

`metadataBase` tells Next.js how to resolve relative URLs in all metadata. Without it, `/og` becomes a broken relative path in the OG image tag. The canonical tag signals to Google which URL is the authoritative version of the page, preventing duplicate-content penalties if the site is reachable at multiple URLs (e.g. with and without `www`).

**Benefit:** Prevents crawl budget waste and duplicate content dilution.

---

#### 3. Dynamic OG image per page
**Where:** `src/app/og/route.tsx` — Edge runtime image generator.

Every blog post gets a unique 1200×630px preview image via `/og?title=Your+Post+Title`. The post's `generateMetadata` sets this as the OG image.

**Benefit:** Posts with custom preview images get 2–3x higher click-through when shared on social media compared to sites with a single generic image.

---

#### 4. `/sitemap.xml`
**Where:** `src/app/sitemap.ts`

Auto-generated on every build. Covers:
- All static pages (`/`, `/work`, `/writing`, `/lab`, `/journey`, `/stack`, `/connect`)
- Live work projects (`/work/ai-medical-scribe`)
- Live lab tools (`/lab/jwt-decoder`, `/lab/cron-builder`)
- Every blog post with its actual publish date

**Benefit:** Tells Google which pages to crawl and in what priority order. New blog posts get indexed faster (hours vs. days) because the sitemap is submitted to Search Console.

---

#### 5. `/robots.txt`
**Where:** `src/app/robots.ts`

```
User-agent: *
Allow: /
Disallow: /og
Sitemap: https://cachewithme.in/sitemap.xml
```

Allows all crawlers on all routes except `/og` (an internal image-generation endpoint that would waste crawl budget if indexed).

**Benefit:** Keeps crawl budget focused on real content pages.

---

#### 6. JSON-LD Structured Data
**Where:**
- `src/app/page.tsx` — `WebSite` + `Person` schemas
- `src/app/writing/[slug]/page.tsx` — `TechArticle` schema per post

JSON-LD is a machine-readable layer of context injected as `<script type="application/ld+json">`. Google reads it to understand who the site is about, what the person does, and what type of content is published.

**`Person` schema** (homepage):
```json
{
  "@type": "Person",
  "name": "Abhishek",
  "jobTitle": "Software Engineer",
  "worksFor": { "name": "Amrita Vishwa Vidyapeetham, Faridabad" },
  "sameAs": ["https://github.com/cachewithme", "https://x.com/cacheWithMe"],
  "knowsAbout": ["Backend Engineering", "AI Systems", "Healthcare Technology"]
}
```

**`TechArticle` schema** (each blog post):
```json
{
  "@type": "TechArticle",
  "headline": "Post title",
  "datePublished": "2025-06-20",
  "author": { "@type": "Person", "name": "Abhishek", "url": "https://cachewithme.in" }
}
```

**Benefit:**
- Enables **rich results** in Google — article cards with author photo, publish date, and reading time shown directly in search results
- Strengthens **E-E-A-T** (Experience, Expertise, Authoritativeness, Trustworthiness) — Google's quality signal for ranking. A Person schema with matching social profiles and professional context is a direct input to this score
- `sameAs` links (GitHub, X, LinkedIn) tell Google these profiles belong to the same entity, consolidating your authority signal across platforms

---

#### 7. RSS Feed
**Where:** `src/app/feed.xml/route.ts`

Serves valid RSS 2.0 XML at `/feed.xml` with all posts, their descriptions, publish dates, and direct URLs.

**Benefit:** RSS readers and content aggregators can discover and syndicate posts, increasing reach. Also a signal that the site is a genuine publishing platform, not a static brochure.

---

#### 8. All metadata sourced from `site.config.ts`
**Where:** `content/site.config.ts`

`layout.tsx`, `Footer.tsx`, JSON-LD schemas, and the RSS feed all read from the same config. No strings duplicated across files.

**Benefit:** When you update your email, employer, or social handles, it propagates everywhere — including meta tags and structured data — in one edit. Stale metadata (wrong email in a JSON-LD schema) is a common SEO oversight; this architecture prevents it.

---

### How to verify

- **Rich results:** Paste any page URL into [Google Rich Results Test](https://search.google.com/test/rich-results)
- **Meta tags:** Use [opengraph.xyz](https://www.opengraph.xyz) to preview OG images per URL
- **Sitemap:** Visit `https://cachewithme.in/sitemap.xml` directly
- **Structured data:** Use [Schema.org Validator](https://validator.schema.org/)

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