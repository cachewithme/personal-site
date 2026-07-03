"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { PaletteSwitcher } from "@/components/ui/PaletteSwitcher";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Lab", href: "/lab" },
  { label: "Stack", href: "/stack" },
  { label: "Journey", href: "/journey" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Accessibility: skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 h-nav",
          "border-b border-[var(--color-border)]",
          "bg-[var(--color-bg-primary)]/90 backdrop-blur-sm",
          "transition-colors duration-200"
        )}
      >
        <nav className="max-w-site mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-mono text-sm font-semibold text-accent hover:opacity-80 transition-opacity duration-150"
          >
            cachewithme.in
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-150",
                  isActive(link.href)
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="block h-0.5 bg-accent mt-0.5 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop right — palette switcher + theme toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <PaletteSwitcher />
            <div className="w-px h-4 bg-[var(--color-border)]" />
            <ThemeToggle />
            <Link
              href="/connect"
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium",
                "bg-accent text-white hover:bg-accent-hover",
                "transition-colors duration-150"
              )}
            >
              Let&apos;s Talk →
            </Link>
          </div>

          {/* Mobile right — theme toggle + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "flex items-center justify-center w-9 h-9 rounded-md",
                "border border-[var(--color-border)]",
                "bg-[var(--color-bg-secondary)]",
                "text-[var(--color-text-secondary)]",
                "transition-colors duration-150"
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile slide-down menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] animate-slide-down">
            <div className="max-w-site mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-150",
                    isActive(link.href)
                      ? "bg-accent-subtle text-accent"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--color-text-muted)]">Palette</span>
                  <PaletteSwitcher />
                </div>
                <Link
                  href="/connect"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-accent text-white hover:bg-accent-hover transition-colors duration-150"
                >
                  Let&apos;s Talk →
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer so content starts below the fixed nav */}
      <div className="h-nav" />
    </>
  );
}