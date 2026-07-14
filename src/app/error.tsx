"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-site py-32 flex flex-col items-center justify-center text-center min-h-[60vh]">
      <p className="font-mono text-sm font-semibold text-red-500 mb-4 tracking-widest uppercase">
        Error
      </p>
      <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-3">
        Something went wrong.
      </h1>
      <p className="text-[var(--color-text-secondary)] mb-10 max-w-sm leading-relaxed">
        An unexpected error occurred. Try refreshing — if it persists, it&apos;s
        on my end.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-full text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}