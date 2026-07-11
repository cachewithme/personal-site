import Image from "next/image";
import { journeyConfig } from "@content/journey.config";
import { heroConfig } from "@content/hero.config";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "6 years of backend engineering — the timeline, the decisions, and what drives me.",
};

function formatDate(date: string | undefined, fallback = "Present"): string {
  if (!date || date.startsWith("PLACEHOLDER")) return fallback;
  const [year, month] = date.split("-");
  if (!month) return year;
  const m = new Date(2024, parseInt(month) - 1, 1).toLocaleString("default", {
    month: "short",
  });
  return `${m} ${year}`;
}

function getYear(date: string | undefined): string {
  if (!date || date.startsWith("PLACEHOLDER")) return "";
  return date.split("-")[0];
}

function isPlaceholder(...values: string[]): boolean {
  return values.some((v) => v?.startsWith("PLACEHOLDER"));
}

export default function JourneyPage() {
  const workItems = journeyConfig.timeline.filter((i) => i.type === "work");
  const educationItems = journeyConfig.timeline.filter(
    (i) => i.type === "education"
  );

  return (
    <div className="container-site py-16">
      {/* Personal statement */}
      <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
        <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden ring-2 ring-[var(--color-border)] ring-offset-4 ring-offset-[var(--color-bg-primary)] mb-6">
          <Image
            src={heroConfig.avatar}
            alt="Abhishek"
            fill
            className="object-cover"
          />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
          Journey
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed text-balance">
          {journeyConfig.summary.startsWith("PLACEHOLDER")
            ? "6 years of backend engineering — from writing my first API to shipping AI-powered systems used by doctors across India."
            : journeyConfig.summary}
        </p>
      </div>

      {/* Career Timeline */}
      <section className="mb-16">
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-8">
          Career
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-border)]" />

          <div className="space-y-10">
            {workItems.map((item, i) => {
              const placeholder = isPlaceholder(item.organization, item.title);
              const startYear = getYear(item.startDate);

              return (
                <div key={i} className="relative pl-9">
                  {/* Dot */}
                  <div
                    className={cn(
                      "absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--color-bg-primary)]",
                      item.current
                        ? "bg-accent"
                        : "bg-[var(--color-border-hover)]"
                    )}
                  />

                  {/* Year label */}
                  {startYear && (
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                      {startYear}
                    </span>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                        {placeholder ? "Previous Role" : item.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {placeholder ? "Add in journey.config.ts" : item.organization}
                      </p>
                    </div>
                    {!placeholder && (
                      <span className="text-xs text-[var(--color-text-muted)] font-mono shrink-0 whitespace-nowrap">
                        {formatDate(item.startDate)} —{" "}
                        {item.current ? "Present" : formatDate(item.endDate)}
                      </span>
                    )}
                  </div>

                  {!placeholder && !item.description.startsWith("PLACEHOLDER") && (
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
                      {item.description}
                    </p>
                  )}

                  {!placeholder &&
                    item.highlights &&
                    item.highlights.some((h) => !h.startsWith("PLACEHOLDER")) && (
                      <ul className="space-y-1 mb-3">
                        {item.highlights
                          .filter((h) => !h.startsWith("PLACEHOLDER"))
                          .map((h, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                            >
                              <span className="text-accent shrink-0 mt-0.5">—</span>
                              {h}
                            </li>
                          ))}
                      </ul>
                    )}

                  {!placeholder &&
                    item.tech &&
                    item.tech.some((t) => !t.startsWith("PLACEHOLDER")) && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech
                          .filter((t) => !t.startsWith("PLACEHOLDER"))
                          .map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                            >
                              {t}
                            </span>
                          ))}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education */}
      {educationItems.length > 0 && (
        <section className="mb-16">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {educationItems.map((item, i) => {
              const placeholder = isPlaceholder(item.organization, item.title);
              const startYear = getYear(item.startDate);
              const endYear = getYear(item.endDate);

              return (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                >
                  {(startYear || endYear) && (
                    <p className="text-[10px] font-mono text-[var(--color-text-muted)] uppercase tracking-widest mb-2">
                      {startYear}
                      {endYear && startYear !== endYear ? ` — ${endYear}` : ""}
                    </p>
                  )}
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">
                    {placeholder ? "Degree — add in journey.config.ts" : item.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {placeholder ? "Institution" : item.organization}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Resume */}
      <section
        id="resume"
        className="p-6 md:p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">
              Resume
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              {journeyConfig.resumeLastUpdated.startsWith("PLACEHOLDER")
                ? "Place your resume at public/files/resume.pdf"
                : `Last updated: ${journeyConfig.resumeLastUpdated}`}
            </p>
          </div>
          <a
            href={journeyConfig.resumePdf}
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors"
          >
            Download Resume PDF
          </a>
        </div>
      </section>
    </div>
  );
}