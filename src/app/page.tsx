import { Hero } from "@/components/sections/Hero";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { siteConfig } from "@content/site.config";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "cachewithme.in",
  url: siteConfig.url,
  description: siteConfig.description,
  author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: siteConfig.status.company,
  },
  sameAs: [
    siteConfig.social.github,
    siteConfig.social.twitter,
    ...(siteConfig.social.linkedin.includes("PLACEHOLDER")
      ? []
      : [siteConfig.social.linkedin]),
  ],
  knowsAbout: [
    "Backend Engineering",
    "AI Systems",
    "Healthcare Technology",
    "Python",
    "FastAPI",
    "Flutter",
  ],
  email: siteConfig.social.email,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <BentoGrid />
    </>
  );
}