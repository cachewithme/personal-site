import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { PostCategory } from "@content/writing.config";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  category: PostCategory;
  tags: string[];
  readingTime: number;
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: (data.title as string) ?? slug,
        date: (data.date as string) ?? "",
        description: (data.description as string) ?? "",
        category: (data.category as PostCategory) ?? "system-design",
        tags: (data.tags as string[]) ?? [],
        readingTime: readingTime(content),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(
  slug: string
): { meta: PostMeta; content: string } | null {
  const filepath = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filepath)) return null;

  const raw = fs.readFileSync(filepath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      title: (data.title as string) ?? slug,
      date: (data.date as string) ?? "",
      description: (data.description as string) ?? "",
      category: (data.category as PostCategory) ?? "system-design",
      tags: (data.tags as string[]) ?? [],
      readingTime: readingTime(content),
    },
    content,
  };
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  const d = new Date(
    parseInt(year),
    parseInt(month) - 1,
    parseInt(day ?? "1")
  );
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: day ? "numeric" : undefined,
  });
}