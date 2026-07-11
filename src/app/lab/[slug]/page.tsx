import Link from "next/link";
import { notFound } from "next/navigation";
import { labConfig } from "@content/lab.config";
import type { Metadata } from "next";

const SPECIFIC_PAGES = ["jwt-decoder", "cron-builder"];

export function generateStaticParams() {
  return labConfig.items
    .filter((i) => !SPECIFIC_PAGES.includes(i.slug))
    .map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const item = labConfig.items.find((i) => i.slug === params.slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default function LabDemoPage({ params }: { params: { slug: string } }) {
  const item = labConfig.items.find((i) => i.slug === params.slug);
  if (!item) notFound();

  return (
    <div className="container-site py-16">
      <Link
        href="/lab"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-accent transition-colors mb-10"
      >
        ← Lab
      </Link>

      <div className="max-w-2xl">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
            {item.category.replace("-", " ")}
          </span>
          <span className="w-px h-3 bg-[var(--color-border)]" />
          {item.usesBackend && (
            <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
              Requires backend
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight mb-4">
          {item.title}
        </h1>

        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {item.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <h2 className="text-base font-semibold text-[var(--color-text-primary)] mb-2">
            Coming soon
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            This demo is currently in development. Check back soon.
          </p>
        </div>
      </div>
    </div>
  );
}