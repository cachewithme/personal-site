"use client";

import { useState } from "react";
import Link from "next/link";
import { workConfig, type Project, type ProjectCategory } from "@content/work.config";
import { cn } from "@/lib/utils";

// ─── Filter Tabs ──────────────────────────────────────────────────────────────
function FilterTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {workConfig.filterTabs.map((tab) => (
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

// ─── Featured Case Study Card ─────────────────────────────────────────────────
function FeaturedCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden mb-10">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Cover */}
        <div className="relative min-h-[240px] md:min-h-[320px] bg-gradient-to-br from-accent/10 to-[var(--color-bg-tertiary)] flex items-center justify-center">
          {project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover absolute inset-0"
            />
          ) : (
            <span className="text-6xl font-black text-accent/10 font-mono select-none">
              {project.slug.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                Featured
              </span>
              {project.categories.slice(0, 2).map((c) => (
                <span
                  key={c}
                  className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)] before:content-['·'] before:mr-2"
                >
                  {c.replace("-", " ")}
                </span>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] leading-tight mb-3">
              {project.title}
            </h2>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {project.description.startsWith("PLACEHOLDER")
                ? project.tagline
                : project.description}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech
                .filter((t) => !t.startsWith("PLACEHOLDER"))
                .map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {t}
                  </span>
                ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/work/${project.slug}`}
                className="px-5 py-2 rounded-full text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors"
              >
                View Case Study →
              </Link>
              {project.links.github && (
                <Link
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors"
                >
                  GitHub ↗
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const isComingSoon = project.status === "coming-soon" || project.status === "wip";
  const isPlaceholder = project.title.startsWith("PLACEHOLDER");

  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden",
        "transition-all duration-200 hover:border-[var(--color-border-hover)] hover:shadow",
        isComingSoon && "opacity-60"
      )}
    >
      {/* Cover */}
      <div className="relative h-44 bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-secondary)] flex items-center justify-center">
        {project.coverImage && !isComingSoon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover absolute inset-0"
          />
        ) : (
          isComingSoon && (
            <span className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)]">
              Coming Soon
            </span>
          )
        )}
        {!isComingSoon && project.status === "live" && (
          <div className="absolute top-3 right-3">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Live
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex flex-wrap gap-1 mb-2">
          {project.categories.slice(0, 2).map((c) => (
            <span
              key={c}
              className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]"
            >
              {c.replace("-", "/")}
            </span>
          ))}
        </div>

        <h3 className="text-base font-semibold text-[var(--color-text-primary)] leading-snug mb-1.5">
          {isPlaceholder ? "Project coming soon" : project.title}
        </h3>

        {!isComingSoon && !isPlaceholder && (
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-2">
            {project.tagline}
          </p>
        )}

        {!isComingSoon && !isPlaceholder && (
          <>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech
                .filter((t) => !t.startsWith("PLACEHOLDER"))
                .slice(0, 3)
                .map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {t}
                  </span>
                ))}
            </div>
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
            >
              View →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const featured = workConfig.projects.find(
    (p) => p.slug === workConfig.featuredSlug
  );
  const others = workConfig.projects.filter(
    (p) => p.slug !== workConfig.featuredSlug
  );

  const featuredVisible =
    activeFilter === "all" ||
    (featured?.categories ?? []).includes(activeFilter as ProjectCategory);

  const filteredOthers =
    activeFilter === "all"
      ? others
      : others.filter((p) =>
          p.categories.includes(activeFilter as ProjectCategory)
        );

  return (
    <div className="container-site py-16">
      {/* Header */}
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3">
          Work
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Things I&apos;ve built, systems I&apos;ve architected, and problems
          I&apos;ve solved in production.
        </p>
      </div>

      {/* Filter tabs */}
      <FilterTabs active={activeFilter} onChange={setActiveFilter} />

      {/* Featured card */}
      {featuredVisible && featured && <FeaturedCard project={featured} />}

      {/* Project grid */}
      {filteredOthers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOthers.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-[var(--color-text-muted)] py-16">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
