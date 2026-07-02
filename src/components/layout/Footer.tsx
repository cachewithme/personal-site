import Link from "next/link";

const FOOTER_LINKS = {
  connect: [
    { label: "LinkedIn", href: "https://linkedin.com/in/PLACEHOLDER_LINKEDIN_SLUG" },
    { label: "GitHub", href: "https://github.com/PLACEHOLDER_GITHUB_USERNAME" },
    { label: "X (@cacheWithMe)", href: "https://x.com/cacheWithMe" },
    { label: "Email", href: "mailto:developers@amritaelearning.org" },
  ],
  navigate: [
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "Lab", href: "/lab" },
    { label: "Stack", href: "/stack" },
    { label: "Journey", href: "/journey" },
    { label: "Connect", href: "/connect" },
  ],
  meta: [
    { label: "RSS Feed", href: "/feed.xml" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="max-w-site mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="font-mono text-sm font-semibold text-[var(--color-text-primary)] hover:text-accent transition-colors duration-150"
            >
              cachewithme.in
            </Link>
            <p className="mt-1 text-xs text-[var(--color-text-muted)] font-mono italic">
              Let&apos;s Cache In..
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
              Backend engineer building AI-powered systems that scale and ship.
            </p>
          </div>

          {/* Connect */}
          <FooterColumn heading="Connect" links={FOOTER_LINKS.connect} external />

          {/* Navigate */}
          <FooterColumn heading="Navigate" links={FOOTER_LINKS.navigate} />

          {/* Meta */}
          <FooterColumn heading="Meta" links={FOOTER_LINKS.meta} />
        </div>

        {/* Bottom strip */}
        <div className="pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--color-text-muted)]">
            © {year} Abhishek · Built with Next.js · Hosted on Vercel
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            Made with ♥ in India
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  links,
  external = false,
}: {
  heading: string;
  links: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
        {heading}
      </h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            {external || link.href.startsWith("http") || link.href.startsWith("mailto") ? (
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm text-[var(--color-text-secondary)] hover:text-accent transition-colors duration-150"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-sm text-[var(--color-text-secondary)] hover:text-accent transition-colors duration-150"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}