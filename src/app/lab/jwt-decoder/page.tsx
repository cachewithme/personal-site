"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTIzIiwibmFtZSI6IkFiaGlzaGVrIiwiaWF0IjoxNzA1MDAwMDAwLCJleHAiOjk5OTk5OTk5OTl9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

interface Decoded {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  isExpired: boolean;
  expiresIn: string | null;
  algorithm: string;
}

function b64decode(str: string): string {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4;
  return atob(pad ? padded + "=".repeat(4 - pad) : padded);
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
}

function decodeJWT(token: string): Decoded | null {
  const parts = token.trim().split(".");
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(b64decode(parts[0])) as Record<string, unknown>;
    const payload = JSON.parse(b64decode(parts[1])) as Record<string, unknown>;
    const now = Math.floor(Date.now() / 1000);
    const exp = typeof payload.exp === "number" ? payload.exp : null;
    const isExpired = exp !== null && exp < now;
    let expiresIn: string | null = null;
    if (exp !== null) {
      const diff = isExpired ? now - exp : exp - now;
      expiresIn = isExpired
        ? `Expired ${formatDuration(diff)} ago`
        : `Expires in ${formatDuration(diff)}`;
    }
    return {
      header,
      payload,
      isExpired,
      expiresIn,
      algorithm: (header.alg as string) ?? "Unknown",
    };
  } catch {
    return null;
  }
}

function JsonPanel({
  label,
  data,
}: {
  label: string;
  data: Record<string, unknown>;
}) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] overflow-hidden flex-1 min-w-0">
      <div className="px-4 py-2 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
          {label}
        </span>
      </div>
      <pre className="p-4 text-xs font-mono text-[var(--color-text-secondary)] overflow-x-auto leading-relaxed">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default function JWTDecoderPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<Decoded | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleDecode(value: string) {
    setInput(value);
    if (!value.trim()) {
      setResult(null);
      setError(null);
      return;
    }
    const decoded = decodeJWT(value);
    if (!decoded) {
      setResult(null);
      setError("Invalid JWT — must have 3 base64url-encoded parts separated by dots.");
    } else {
      setResult(decoded);
      setError(null);
    }
  }

  function loadSample() {
    handleDecode(SAMPLE_JWT);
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
            Runs in browser — nothing sent to server
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight mb-3">
          JWT Decoder
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Paste any JWT token to instantly decode its header, payload, and
          check expiry status.
        </p>
      </div>

      {/* Input */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-[var(--color-text-primary)]">
            Paste your JWT token
          </label>
          <button
            onClick={loadSample}
            className="text-xs text-accent hover:text-accent-hover transition-colors"
          >
            Load sample token
          </button>
        </div>
        <textarea
          value={input}
          onChange={(e) => handleDecode(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTIzIn0.signature"
          rows={4}
          className={cn(
            "w-full rounded-xl border bg-[var(--color-bg-secondary)] px-4 py-3",
            "font-mono text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]",
            "resize-none outline-none transition-colors duration-150",
            "focus:border-accent",
            error
              ? "border-red-500/50"
              : "border-[var(--color-border)]"
          )}
          spellCheck={false}
        />
        {error && (
          <p className="mt-2 text-xs text-red-500">{error}</p>
        )}
        {input && !error && (
          <button
            onClick={() => handleDecode("")}
            className="mt-2 text-xs text-[var(--color-text-muted)] hover:text-accent transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          {/* Status bar */}
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-semibold border",
                result.isExpired
                  ? "bg-red-500/10 text-red-500 border-red-500/20"
                  : "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
              )}
            >
              {result.isExpired ? "Expired" : "Valid"}
            </span>
            <span className="text-sm text-[var(--color-text-secondary)]">
              Algorithm:{" "}
              <span className="font-mono font-medium text-[var(--color-text-primary)]">
                {result.algorithm}
              </span>
            </span>
            {result.expiresIn && (
              <>
                <span className="w-px h-4 bg-[var(--color-border)]" />
                <span className="text-sm text-[var(--color-text-secondary)]">
                  {result.expiresIn}
                </span>
              </>
            )}
          </div>

          {/* Header + Payload panels */}
          <div className="flex flex-col md:flex-row gap-4">
            <JsonPanel label="Header" data={result.header} />
            <JsonPanel label="Payload" data={result.payload} />
          </div>
        </div>
      )}

      {/* How it works */}
      <div className="mt-16 pt-10 border-t border-[var(--color-border)] max-w-2xl">
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
          How it works
        </h2>
        <div className="space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          <p>
            A JWT (JSON Web Token) is a compact, URL-safe way to represent
            claims between two parties. It has three parts separated by dots:
          </p>
          <div className="font-mono text-xs p-4 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
            <span className="text-blue-500">header</span>
            <span className="text-[var(--color-text-muted)]">.</span>
            <span className="text-green-500">payload</span>
            <span className="text-[var(--color-text-muted)]">.</span>
            <span className="text-orange-400">signature</span>
          </div>
          <p>
            The <strong className="text-[var(--color-text-primary)]">header</strong> contains the
            token type and signing algorithm. The{" "}
            <strong className="text-[var(--color-text-primary)]">payload</strong> contains the
            claims — who the token belongs to, when it expires, and any custom
            data. The{" "}
            <strong className="text-[var(--color-text-primary)]">signature</strong> is used to
            verify the token hasn&apos;t been tampered with (requires the secret
            key — not shown here).
          </p>
          <p className="text-[var(--color-text-muted)] text-xs p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            This tool decodes entirely in your browser using the Web API. Your
            token is never sent to any server.
          </p>
        </div>
      </div>
    </div>
  );
}