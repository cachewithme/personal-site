"use client";

import { useState } from "react";
import Link from "next/link";
import { writingConfig } from "@content/writing.config";
import { cn } from "@/lib/utils";
import type { PostMeta } from "@/lib/posts";

function FilterTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {writingConfig.categories.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150",
            active === tab.value
              ? "bg-accent text-white"
              : "bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function PostCard({
  post,
  formattedDate,
}: {
  post: PostMeta;
  formattedDate: string;
}) {
  const categoryLabel =
    writingConfig.categories.find((c) => c.value === post.category)?.label ??
    post.category;

  return (
    <Link
      href={`/writing/${post.slug}`}
      className="group block p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] hover:shadow transition-all duration-200"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
          {categoryLabel}
        </span>
        <span className="w-px h-3 bg-[var(--color-border)]" />
        <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
          {post.readingTime} min read
        </span>
      </div>

      <h2 className="text-lg font-semibold text-[var(--color-text-primary)] leading-snug mb-2 group-hover:text-accent transition-colors duration-150">
        {post.title}
      </h2>

      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-2">
        {post.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--color-text-muted)] font-mono">
          {formattedDate}
        </span>
        <span className="text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          Read →
        </span>
      </div>
    </Link>
  );
}

export function WritingList({
  posts,
  formattedDates,
}: {
  posts: PostMeta[];
  formattedDates: Record<string, string>;
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  return (
    <>
      <FilterTabs active={activeFilter} onChange={setActiveFilter} />

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
          {filtered.map((post) => (
            <PostCard
              key={post.slug}
              post={post}
              formattedDate={formattedDates[post.slug] ?? ""}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-[var(--color-text-muted)] py-16">
          Nothing in this category yet.
        </p>
      )}
    </>
  );
}