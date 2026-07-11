"use client";

import { useState } from "react";
import Link from "next/link";
import { labConfig, type LabItem } from "@content/lab.config";
import { cn } from "@/lib/utils";

function FilterTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {labConfig.filterTabs.map((tab) => (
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

function LabCard({ item }: { item: LabItem }) {
  const isComingSoon = item.status === "coming-soon";

  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6",
        "flex flex-col justify-between",
        "transition-all duration-200 hover:border-[var(--color-border-hover)] hover:shadow",
        isComingSoon && "opacity-60"
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
            {item.category.replace("-", " ")}
          </span>
          {item.status === "live" && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Live
            </span>
          )}
          {isComingSoon && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium border border-[var(--color-border)] text-[var(--color-text-muted)]">
              Coming Soon
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {item.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        {!isComingSoon ? (
          <Link
            href={`/lab/${item.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            Try Now →
          </Link>
        ) : (
          <span className="text-sm text-[var(--color-text-muted)]">
            In progress
          </span>
        )}
      </div>
    </div>
  );
}

export default function LabPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? labConfig.items
      : labConfig.items.filter((i) => i.category === activeFilter);

  return (
    <div className="container-site py-16">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3">
          Lab
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Where I build things to understand them. Live demos, useful tools,
          and experiments — all running in your browser.
        </p>
      </div>

      <FilterTabs active={activeFilter} onChange={setActiveFilter} />

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <LabCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-[var(--color-text-muted)] py-16">
          Nothing in this category yet.
        </p>
      )}
    </div>
  );
}
