// Homepage placeholder — Week 2 builds the Hero + Bento Grid
export default function HomePage() {
  return (
    <div className="container-site py-16">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-muted)]">
          🚧 Building in public — Week 1 foundation complete
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-[var(--color-text-primary)] text-balance leading-tight">
          Hi, I&apos;m Abhishek
        </h1>

        <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl text-balance">
          Backend Engineer building AI-powered systems that scale and ship.
        </p>

        <p className="text-sm text-[var(--color-text-muted)] font-mono">
          cachewithme.in · Let&apos;s Cache In..
        </p>

        <div className="flex items-center gap-3 mt-2">
          <a
            href="/work"
            className="px-5 py-2.5 rounded-full text-sm font-medium bg-accent text-white hover:bg-accent-hover transition-colors duration-150"
          >
            See My Work →
          </a>
          <a
            href="/connect"
            className="px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-accent hover:text-accent transition-colors duration-150"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </div>
  );
}