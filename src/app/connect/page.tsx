import Link from "next/link";
import { connectConfig } from "@content/connect.config";
import { Briefcase, Users, MessageCircle, Mail, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Connect",
  description: connectConfig.subheadline,
};

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  Users,
  MessageCircle,
  Mail,
};

function isPlaceholder(href: string): boolean {
  return href.includes("PLACEHOLDER");
}

export default function ConnectPage() {
  return (
    <div className="container-site py-16">
      {/* Header */}
      <div className="mb-12 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3 leading-tight">
          {connectConfig.headline}
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          {connectConfig.subheadline}
        </p>
      </div>

      {/* Intent cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
        {connectConfig.intents.map((intent) => {
          const Icon = ICON_MAP[intent.icon] ?? Mail;
          const disabled = isPlaceholder(intent.href);

          return (
            <div
              key={intent.id}
              className={cn(
                "p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]",
                "flex flex-col gap-4 transition-all duration-200",
                !disabled && "hover:border-[var(--color-border-hover)] hover:shadow",
                disabled && "opacity-60"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center text-accent">
                  <Icon size={18} />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[var(--color-text-primary)] mb-1">
                    {intent.title}
                  </h2>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {intent.description}
                  </p>
                </div>
              </div>

              {disabled ? (
                <span className="text-sm text-[var(--color-text-muted)] self-start">
                  Link coming soon
                </span>
              ) : intent.href.startsWith("/") ? (
                <Link
                  href={intent.href}
                  className="text-sm font-medium text-accent hover:text-accent-hover transition-colors self-start"
                >
                  {intent.cta}
                </Link>
              ) : (
                <a
                  href={intent.href}
                  target={intent.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent hover:text-accent-hover transition-colors self-start"
                >
                  {intent.cta}
                </a>
              )}
            </div>
          );
        })}
      </div>

      {/* Response time */}
      <div className="flex items-center gap-3 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] max-w-md">
        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
        <p className="text-sm text-[var(--color-text-secondary)]">
          {connectConfig.responseTime}
        </p>
      </div>
    </div>
  );
}