import { getAllPosts, formatDate } from "@/lib/posts";
import { WritingList } from "./WritingList";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Long-form posts on backend engineering, AI systems, and healthcare tech.",
};

export default function WritingPage() {
  const posts = getAllPosts();
  const formattedDates = Object.fromEntries(
    posts.map((p) => [p.slug, formatDate(p.date)])
  );

  return (
    <div className="container-site py-16">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3">
          Writing
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Long-form posts on backend engineering, AI systems, and healthcare
          tech. Written to be useful, not to fill a content calendar.
        </p>
      </div>

      <WritingList posts={posts} formattedDates={formattedDates} />
    </div>
  );
}