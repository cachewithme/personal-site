import { stackConfig, type StackItem } from "@content/stack.config";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Stack",
  description:
    "The tools, languages, and frameworks I rely on day-to-day.",
};

const PROFICIENCY_LABEL = {
  expert: "Expert",
  proficient: "Proficient",
  learning: "Learning",
};

const PROFICIENCY_COLOR = {
  expert: "text-accent border-accent/30 bg-accent/5",
  proficient: "text-[var(--color-text-secondary)] border-[var(--color-border)] bg-[var(--color-bg-secondary)]",
  learning: "text-[var(--color-text-muted)] border-[var(--color-border)] bg-transparent",
};

function isPlaceholder(name: string): boolean {
  return name.startsWith("PLACEHOLDER");
}

function StackChip({ item }: { item: StackItem }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-sm",
        "bg-[var(--color-bg-secondary)] border-[var(--color-border)]"
      )}
    >
      <span className="font-medium text-[var(--color-text-primary)]">
        {item.name}
      </span>
      <span
        className={cn(
          "text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded border shrink-0",
          PROFICIENCY_COLOR[item.proficiency]
        )}
      >
        {PROFICIENCY_LABEL[item.proficiency]}
      </span>
    </div>
  );
}

export default function StackPage() {
  const realCategories = stackConfig.categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => !isPlaceholder(item.name)),
    }))
    .filter((cat) => cat.items.length > 0);

  const realUses = Object.entries(stackConfig.uses).filter(
    ([, v]) => !v.value.startsWith("PLACEHOLDER")
  );

  return (
    <div className="container-site py-16">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3">
          Stack
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          What I reach for when building. Proficiency is honest — things I
          can do well vs. things still clicking into place.
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-10 mb-16">
        {realCategories.map((cat) => (
          <section key={cat.id}>
            <h2 className="text-sm font-semibold font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
              {cat.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {cat.items.map((item) => (
                <StackChip key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Proficiency legend */}
      <div className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] mb-16 max-w-lg">
        <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
          Proficiency key
        </p>
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            <span className="font-semibold text-accent">Expert</span> — I reach
            for this without thinking.
          </p>
          <p>
            <span className="font-semibold text-[var(--color-text-primary)]">
              Proficient
            </span>{" "}
            — Solid production experience, occasional reference needed.
          </p>
          <p>
            <span className="font-semibold text-[var(--color-text-muted)]">
              Learning
            </span>{" "}
            — Actively building projects with this.
          </p>
        </div>
      </div>

      {/* Uses */}
      {realUses.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
            Uses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {realUses.map(([key, entry]) => (
              <div
                key={key}
                className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
              >
                <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                  {entry.label}
                </p>
                <p className="text-sm font-medium text-[var(--color-text-primary)]">
                  {entry.value}
                </p>
                {"note" in entry &&
                  entry.note &&
                  !entry.note.startsWith("PLACEHOLDER") && (
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {entry.note}
                    </p>
                  )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}