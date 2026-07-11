import Image from "next/image";
import Link from "next/link";
import { heroConfig } from "@content/hero.config";

export function Hero() {
  const headlineLines = heroConfig.headline.split("\n");

  return (
    <section className="relative min-h-[calc(100vh-var(--nav-height))] flex flex-col items-center justify-center text-center px-4 py-20">
      {/* Avatar */}
      <div className="relative w-[72px] h-[72px] mb-5 rounded-full overflow-hidden ring-2 ring-[var(--color-border)] ring-offset-2 ring-offset-[var(--color-bg-primary)]">
        <Image
          src={heroConfig.avatar}
          alt="Abhishek"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Greeting */}
      <p className="font-mono text-sm text-[var(--color-text-muted)] tracking-wide mb-3">
        {heroConfig.greeting}
      </p>

      {/* H1 */}
      <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[var(--color-text-primary)] leading-[1.12] text-balance max-w-3xl mb-5">
        {headlineLines[0]}
        {headlineLines[1] && (
          <>
            <br />
            <span className="text-accent">{headlineLines[1]}</span>
          </>
        )}
      </h1>

      {/* Subheadline */}
      <p className="text-base md:text-lg text-[var(--color-text-secondary)] max-w-[520px] leading-relaxed text-balance mb-8">
        {heroConfig.subheadline}
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
        <Link
          href={heroConfig.primaryCta.href}
          className="px-6 py-3 rounded-full text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors duration-150 w-full sm:w-auto text-center"
        >
          {heroConfig.primaryCta.label}
        </Link>
        <Link
          href={heroConfig.secondaryCta.href}
          className="px-6 py-3 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors duration-150 w-full sm:w-auto text-center"
        >
          {heroConfig.secondaryCta.label}
        </Link>
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[var(--color-text-muted)]">
        <span>{heroConfig.status.company}</span>
        <span className="hidden sm:inline-block w-px h-3 bg-[var(--color-border)]" />
        <span>{heroConfig.status.location}</span>
        <span className="hidden sm:inline-block w-px h-3 bg-[var(--color-border)]" />
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          {heroConfig.status.badge}
        </span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-text-muted)] animate-bounce">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
