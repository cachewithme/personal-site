import Link from "next/link";
import { workConfig } from "@content/work.config";
import { labConfig } from "@content/lab.config";
import { stackConfig } from "@content/stack.config";
import { siteConfig } from "@content/site.config";
import { getAllPosts } from "@/lib/posts";
import { cn } from "@/lib/utils";

// Decorative contribution-style grid: 7 rows (Mon–Sun) × 15 weeks, row-major
// Values: 0 = none, 1–4 = activity level
const ACTIVITY = [
  1,0,2,0,1,0,2,1,0,2,1,3,2,1,1, // Mon
  0,1,1,2,1,0,1,3,1,2,0,1,1,2,3, // Tue
  2,1,0,3,2,1,1,2,0,1,3,2,2,1,2, // Wed
  1,2,1,1,0,3,0,1,2,1,2,1,3,3,2, // Thu
  0,1,2,0,1,2,2,1,1,3,1,2,0,2,4, // Fri
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0, // Sat
  0,0,0,0,0,0,0,1,0,0,0,0,0,0,0, // Sun
];

const ACTIVITY_COLOR: Record<number, string> = {
  0: "bg-[var(--color-bg-tertiary)]",
  1: "bg-accent/25",
  2: "bg-accent/50",
  3: "bg-accent/75",
  4: "bg-accent",
};

function BentoCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]",
        "p-5 transition-all duration-200 hover:border-[var(--color-border-hover)] hover:shadow",
        className
      )}
    >
      {children}
    </div>
  );
}

function CardLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
      {children}
    </p>
  );
}

function FeaturedWorkCard() {
  const project = workConfig.projects.find(
    (p) => p.slug === workConfig.featuredSlug
  );
  if (!project) return null;

  return (
    <BentoCard className="col-span-12 lg:col-span-6 flex flex-col justify-between min-h-[210px]">
      <div>
        <div className="flex items-start justify-between mb-3">
          <CardLabel>Featured Work</CardLabel>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Live
          </span>
        </div>
        <h3 className="text-lg font-bold text-[var(--color-text-primary)] leading-tight mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
          {project.tagline}
        </p>
      </div>
      <div className="mt-5">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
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
          View Case Study →
        </Link>
      </div>
    </BentoCard>
  );
}

function LatestArticleCard() {
  const latest = getAllPosts()[0] ?? null;

  return (
    <BentoCard className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between min-h-[180px]">
      <CardLabel>Latest Article</CardLabel>
      {latest ? (
        <>
          <div className="flex-1 py-1">
            <p className="text-sm font-semibold text-[var(--color-text-primary)] leading-snug mb-1.5 line-clamp-2">
              {latest.title}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {latest.readingTime} min read
            </p>
          </div>
          <Link
            href={`/writing/${latest.slug}`}
            className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            Read →
          </Link>
        </>
      ) : (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center py-4 gap-2">
            <p className="text-sm text-[var(--color-text-secondary)] text-balance leading-snug">
              First article dropping soon.
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              System design · AI · Healthcare
            </p>
          </div>
          <Link
            href="/writing"
            className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            See Writing →
          </Link>
        </>
      )}
    </BentoCard>
  );
}

function LabHighlightCard() {
  const lab = labConfig.items.find((i) => i.status === "live");
  if (!lab) return null;

  return (
    <BentoCard className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col justify-between min-h-[180px]">
      <CardLabel>Lab</CardLabel>
      <div className="flex-1 py-1">
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">
          {lab.title}
        </h3>
        <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">
          {lab.description}
        </p>
      </div>
      <Link
        href={`/lab/${lab.slug}`}
        className="mt-4 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
      >
        Try it →
      </Link>
    </BentoCard>
  );
}

function StackStripCard() {
  const topItems = stackConfig.categories
    .flatMap((c) => c.items)
    .filter((i) => !i.name.startsWith("PLACEHOLDER"))
    .slice(0, 9);

  return (
    <BentoCard className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col">
      <CardLabel>Stack</CardLabel>
      <div className="flex flex-wrap gap-1.5">
        {topItems.map((item) => (
          <span
            key={item.name}
            className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-secondary)]"
          >
            {item.name}
          </span>
        ))}
      </div>
      <Link
        href="/stack"
        className="mt-auto pt-4 inline-flex text-xs text-[var(--color-text-muted)] hover:text-accent transition-colors"
      >
        Full stack →
      </Link>
    </BentoCard>
  );
}

function CareerStatsCard() {
  const stats = [
    { value: "6+", label: "Years" },
    { value: "3+", label: "Products" },
    { value: "∞", label: "Coffees" },
  ];

  return (
    <BentoCard className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col">
      <CardLabel>By the Numbers</CardLabel>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-2xl font-bold text-[var(--color-text-primary)] leading-none mb-1">
              {s.value}
            </p>
            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wide">
              {s.label}
            </p>
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mt-auto">
        Backend engineer. 6 years turning complex requirements into
        production-ready systems.
      </p>
    </BentoCard>
  );
}

function GitHubActivityCard() {
  const githubUrl = siteConfig.social.github.includes("PLACEHOLDER")
    ? "https://github.com"
    : siteConfig.social.github;

  return (
    <BentoCard className="col-span-12 lg:col-span-6">
      <div className="flex items-center justify-between mb-3">
        <CardLabel>GitHub Activity</CardLabel>
        <Link
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--color-text-muted)] hover:text-accent transition-colors"
        >
          View profile →
        </Link>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(15, 1fr)",
          gap: "3px",
        }}
      >
        {ACTIVITY.map((val, i) => (
          <div
            key={i}
            className={cn(
              "aspect-square rounded-[2px]",
              ACTIVITY_COLOR[val as keyof typeof ACTIVITY_COLOR] ??
                ACTIVITY_COLOR[0]
            )}
          />
        ))}
      </div>
      <p className="text-[11px] text-[var(--color-text-muted)] mt-3">
        Consistently shipping — 15 weeks of commits
      </p>
    </BentoCard>
  );
}

function CurrentlyBuildingCard() {
  return (
    <BentoCard className="col-span-12 border-l-2 border-l-accent">
      <CardLabel>Currently Building</CardLabel>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-1">
            AI Medical Scribe v2 — clinical documentation
          </h3>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Rebuilding the core pipeline with improved accuracy, multi-language
            support, and a faster API layer.
          </p>
        </div>
        <Link
          href="/work/ai-medical-scribe"
          className="shrink-0 text-sm font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap"
        >
          Learn more →
        </Link>
      </div>
    </BentoCard>
  );
}

export function BentoGrid() {
  return (
    <section className="container-site pb-24">
      <div className="bento-grid">
        <FeaturedWorkCard />
        <LatestArticleCard />
        <LabHighlightCard />
        <StackStripCard />
        <CareerStatsCard />
        <GitHubActivityCard />
        <CurrentlyBuildingCard />
      </div>
    </section>
  );
}
