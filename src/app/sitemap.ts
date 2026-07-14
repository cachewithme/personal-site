import { MetadataRoute } from "next";
import { workConfig } from "@content/work.config";
import { labConfig } from "@content/lab.config";
import { getAllPosts } from "@/lib/posts";

const BASE = "https://cachewithme.in";
const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE,              lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/work`,    lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/writing`, lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/lab`,     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/journey`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/stack`,   lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/connect`, lastModified: now, changeFrequency: "yearly",  priority: 0.6 },
  ];

  const workPages: MetadataRoute.Sitemap = workConfig.projects
    .filter((p) => p.status === "live")
    .map((p) => ({
      url: `${BASE}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const labPages: MetadataRoute.Sitemap = labConfig.items
    .filter((i) => i.status === "live")
    .map((i) => ({
      url: `${BASE}/lab/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const postPages: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: `${BASE}/writing/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "never" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...workPages, ...labPages, ...postPages];
}
