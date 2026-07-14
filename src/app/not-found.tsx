import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <div className="container-site py-32 flex flex-col items-center justify-center text-center min-h-[60vh]">
      <p className="font-mono text-sm font-semibold text-accent mb-4 tracking-widest uppercase">
        404
      </p>
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3">
        Cache miss.
      </h1>
      <p className="text-[var(--color-text-secondary)] mb-10 max-w-sm leading-relaxed">
        This page doesn&apos;t exist — it may have been moved, renamed, or
        never cached in the first place.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-full text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors"
        >
          Go Home
        </Link>
        <Link
          href="/work"
          className="px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors"
        >
          See Work
        </Link>
        <Link
          href="/writing"
          className="px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors"
        >
          Writing
        </Link>
      </div>
    </div>
  );
}