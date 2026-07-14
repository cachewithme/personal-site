import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/posts";
import { writingConfig } from "@content/writing.config";
import { siteConfig } from "@content/site.config";
import type { Metadata } from "next";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPost(params.slug);
  if (!post) return {};
  const { meta } = post;
  const ogUrl = `/og?title=${encodeURIComponent(meta.title)}`;
  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      publishedTime: meta.date,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogUrl],
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const { meta, content } = post;
  const categoryLabel =
    writingConfig.categories.find((c) => c.value === meta.category)?.label ??
    meta.category;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    keywords: meta.tags.join(", "),
    url: `${siteConfig.url}/writing/${meta.slug}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    image: `${siteConfig.url}/og?title=${encodeURIComponent(meta.title)}`,
  };

  return (
    <div className="container-site py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Link
        href="/writing"
        className="inline-flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-accent transition-colors mb-10"
      >
        ← Writing
      </Link>

      {/* Post header */}
      <header className="max-w-2xl mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
            {categoryLabel}
          </span>
          <span className="w-px h-3 bg-[var(--color-border)]" />
          <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
            {meta.readingTime} min read
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight mb-4">
          {meta.title}
        </h1>

        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
          {meta.description}
        </p>

        <div className="flex items-center gap-3">
          <span className="text-sm font-mono text-[var(--color-text-muted)]">
            {formatDate(meta.date)}
          </span>
          {meta.tags.length > 0 && (
            <>
              <span className="w-px h-3 bg-[var(--color-border)]" />
              <div className="flex flex-wrap gap-1.5">
                {meta.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      <hr className="border-[var(--color-border)] mb-12 max-w-2xl" />

      {/* MDX content */}
      <article className="prose max-w-2xl prose-headings:font-bold prose-headings:text-[var(--color-text-primary)] prose-p:text-[var(--color-text-secondary)] prose-p:leading-relaxed prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-[var(--color-text-primary)] prose-code:text-[var(--color-text-primary)] prose-code:bg-[var(--color-bg-secondary)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[var(--color-bg-secondary)] prose-pre:border prose-pre:border-[var(--color-border)] prose-blockquote:border-l-accent prose-blockquote:text-[var(--color-text-secondary)] prose-hr:border-[var(--color-border)] prose-li:text-[var(--color-text-secondary)] prose-th:text-[var(--color-text-primary)] prose-td:text-[var(--color-text-secondary)]">
        <MDXRemote source={content} />
      </article>

      {/* Footer */}
      <div className="mt-16 pt-10 border-t border-[var(--color-border)] max-w-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link
          href="/writing"
          className="text-sm text-[var(--color-text-muted)] hover:text-accent transition-colors"
        >
          ← Back to Writing
        </Link>
        <a
          href={`https://x.com/intent/tweet?text=${encodeURIComponent(`"${meta.title}" by @cacheWithMe`)}&url=${encodeURIComponent(`https://cachewithme.in/writing/${meta.slug}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
        >
          Share on X →
        </a>
      </div>
    </div>
  );
}