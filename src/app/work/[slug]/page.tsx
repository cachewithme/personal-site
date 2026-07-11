import Link from "next/link";
import { notFound } from "next/navigation";
import { workConfig } from "@content/work.config";
import type { Metadata } from "next";

export function generateStaticParams() {
  return workConfig.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = workConfig.projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = workConfig.projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <div className="container-site py-16">
      <Link
        href="/work"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-accent transition-colors mb-10"
      >
        ← Back to Work
      </Link>

      <div className="max-w-3xl">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
          {project.categories.map((c) => (
            <span
              key={c}
              className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]"
            >
              {c.replace("-", " ")}
            </span>
          ))}
          <span className="w-px h-3 bg-[var(--color-border)]" />
          <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
            {project.year}
          </span>
          {project.status === "live" && (
            <>
              <span className="w-px h-3 bg-[var(--color-border)]" />
              <span className="flex items-center gap-1 text-[10px] font-mono text-green-600 dark:text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Live
              </span>
            </>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight mb-4">
          {project.title}
        </h1>

        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
          {project.description.startsWith("PLACEHOLDER")
            ? project.tagline
            : project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tech
            .filter((t) => !t.startsWith("PLACEHOLDER"))
            .map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]"
              >
                {t}
              </span>
            ))}
        </div>

        {/* Cover placeholder */}
        <div className="w-full h-64 rounded-xl bg-gradient-to-br from-accent/10 to-[var(--color-bg-tertiary)] border border-[var(--color-border)] flex items-center justify-center mb-10">
          <p className="text-sm text-[var(--color-text-muted)]">
            Architecture diagram coming soon
          </p>
        </div>

        {/* Case study placeholder */}
        <div className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <h2 className="text-base font-semibold text-[var(--color-text-primary)] mb-2">
            Full case study in progress
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            The detailed write-up covering the problem, architecture, key
            decisions, and results is being prepared.
          </p>
        </div>
      </div>
    </div>
  );
}