"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const PRESETS = [
  { label: "Every minute",    cron: "* * * * *" },
  { label: "Every hour",      cron: "0 * * * *" },
  { label: "Daily midnight",  cron: "0 0 * * *" },
  { label: "Every Monday",    cron: "0 9 * * 1" },
  { label: "1st of month",    cron: "0 0 1 * *" },
  { label: "Every 5 minutes", cron: "*/5 * * * *" },
  { label: "Weekdays 9am",    cron: "0 9 * * 1-5" },
];

const FIELD_LABELS = ["Minute", "Hour", "Day (month)", "Month", "Day (week)"];
const FIELD_HINTS = ["0–59", "0–23", "1–31", "1–12", "0–6 (Sun=0)"];

function matchField(value: number, field: string): boolean {
  if (field === "*") return true;
  if (field.startsWith("*/")) {
    const step = parseInt(field.slice(2));
    return !isNaN(step) && value % step === 0;
  }
  if (field.includes(",")) {
    return field.split(",").some((f) => parseInt(f.trim()) === value);
  }
  if (field.includes("-")) {
    const [a, b] = field.split("-").map(Number);
    return value >= a && value <= b;
  }
  return parseInt(field) === value;
}

function getNextRuns(cronStr: string, count = 5): Date[] | null {
  const parts = cronStr.trim().split(/\s+/);
  if (parts.length !== 5) return null;
  const [min, hour, dom, month, dow] = parts;

  const results: Date[] = [];
  const now = new Date();
  const current = new Date(now);
  current.setSeconds(0, 0);
  current.setMinutes(current.getMinutes() + 1);

  let iterations = 0;
  while (results.length < count && iterations < 100000) {
    iterations++;
    try {
      if (
        matchField(current.getMinutes(), min) &&
        matchField(current.getHours(), hour) &&
        matchField(current.getDate(), dom) &&
        matchField(current.getMonth() + 1, month) &&
        matchField(current.getDay(), dow)
      ) {
        results.push(new Date(current));
      }
    } catch {
      return null;
    }
    current.setMinutes(current.getMinutes() + 1);
  }
  return results.length > 0 ? results : null;
}

function describeCron(cronStr: string): string {
  const parts = cronStr.trim().split(/\s+/);
  if (parts.length !== 5) return "Invalid expression";
  const [min, hour, dom, month, dow] = parts;

  if (min === "*" && hour === "*" && dom === "*" && month === "*" && dow === "*")
    return "Every minute";
  if (min === "0" && hour === "*" && dom === "*" && month === "*" && dow === "*")
    return "At the start of every hour";
  if (min === "0" && hour === "0" && dom === "*" && month === "*" && dow === "*")
    return "Every day at midnight";
  if (min === "0" && hour === "9" && dom === "*" && month === "*" && dow === "1")
    return "Every Monday at 9:00 AM";
  if (min === "0" && hour === "0" && dom === "1" && month === "*" && dow === "*")
    return "At midnight on the 1st of every month";
  if (min.startsWith("*/") && hour === "*" && dom === "*" && month === "*" && dow === "*")
    return `Every ${min.slice(2)} minutes`;
  if (min === "0" && hour === "9" && dom === "*" && month === "*" && dow === "1-5")
    return "Weekdays (Mon–Fri) at 9:00 AM";

  const parts2: string[] = [];
  if (min !== "*") parts2.push(`at minute ${min}`);
  if (hour !== "*") parts2.push(`hour ${hour}`);
  if (dom !== "*") parts2.push(`day ${dom} of the month`);
  if (month !== "*") parts2.push(`in month ${month}`);
  if (dow !== "*") {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const d = parseInt(dow);
    parts2.push(`on ${!isNaN(d) ? days[d] : dow}`);
  }
  return parts2.length ? `Runs ${parts2.join(", ")}` : "Every minute";
}

function isValidCron(cronStr: string): boolean {
  const parts = cronStr.trim().split(/\s+/);
  if (parts.length !== 5) return false;
  return parts.every((p) => /^[\d*,\-\/]+$/.test(p));
}

export default function CronBuilderPage() {
  const [fields, setFields] = useState(["*", "*", "*", "*", "*"]);

  const cronStr = fields.join(" ");
  const valid = isValidCron(cronStr);
  const description = valid ? describeCron(cronStr) : "Invalid expression";
  const nextRuns = valid ? getNextRuns(cronStr) : null;

  function setField(i: number, value: string) {
    setFields((prev) => {
      const next = [...prev];
      next[i] = value || "*";
      return next;
    });
  }

  function loadPreset(cron: string) {
    setFields(cron.split(" "));
  }

  return (
    <div className="container-site py-16">
      <Link
        href="/lab"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-accent transition-colors mb-10"
      >
        ← Lab
      </Link>

      {/* Header */}
      <div className="max-w-2xl mb-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
            Tool
          </span>
          <span className="w-px h-3 bg-[var(--color-border)]" />
          <span className="text-[10px] font-mono text-green-600 dark:text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Runs in browser
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight mb-3">
          CRON Builder
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Build and validate CRON expressions. See what your schedule means in
          plain English and when it fires next.
        </p>
      </div>

      {/* Presets */}
      <div className="mb-8">
        <p className="text-xs font-mono text-[var(--color-text-muted)] uppercase tracking-widest mb-3">
          Presets
        </p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.cron}
              onClick={() => loadPreset(p.cron)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                cronStr === p.cron
                  ? "bg-accent text-white border-accent"
                  : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent bg-[var(--color-bg-secondary)]"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Field inputs */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {FIELD_LABELS.map((label, i) => (
          <div key={label}>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
              {label}
            </label>
            <input
              value={fields[i]}
              onChange={(e) => setField(i, e.target.value)}
              className={cn(
                "w-full rounded-lg border px-3 py-2 font-mono text-sm text-center",
                "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]",
                "outline-none focus:border-accent transition-colors",
                "border-[var(--color-border)]"
              )}
              spellCheck={false}
            />
            <p className="text-[10px] text-[var(--color-text-muted)] text-center mt-1">
              {FIELD_HINTS[i]}
            </p>
          </div>
        ))}
      </div>

      {/* Expression display */}
      <div className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] mb-4">
        <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-2">
          Expression
        </p>
        <p className="font-mono text-2xl font-bold text-[var(--color-text-primary)] tracking-widest mb-3">
          {cronStr}
        </p>
        <p
          className={cn(
            "text-sm",
            valid
              ? "text-[var(--color-text-secondary)]"
              : "text-red-500"
          )}
        >
          {description}
        </p>
      </div>

      {/* Next runs */}
      {nextRuns && nextRuns.length > 0 && (
        <div className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
            Next 5 runs
          </p>
          <div className="space-y-2">
            {nextRuns.map((date, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-mono text-[var(--color-text-muted)] w-4">
                  {i + 1}.
                </span>
                <span className="text-sm font-mono text-[var(--color-text-primary)]">
                  {date.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How it works */}
      <div className="mt-16 pt-10 border-t border-[var(--color-border)] max-w-2xl">
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
          CRON syntax reference
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                {["Field", "Values", "Wildcards"].map((h) => (
                  <th
                    key={h}
                    className="text-left py-2 pr-4 text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {[
                ["Minute", "0–59", "* , - /"],
                ["Hour", "0–23", "* , - /"],
                ["Day of month", "1–31", "* , - /"],
                ["Month", "1–12", "* , - /"],
                ["Day of week", "0–6 (Sun=0)", "* , - /"],
              ].map(([field, values, wildcards]) => (
                <tr key={field}>
                  <td className="py-2 pr-4 text-[var(--color-text-secondary)]">
                    {field}
                  </td>
                  <td className="py-2 pr-4 font-mono text-xs text-[var(--color-text-muted)]">
                    {values}
                  </td>
                  <td className="py-2 font-mono text-xs text-[var(--color-text-muted)]">
                    {wildcards}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}