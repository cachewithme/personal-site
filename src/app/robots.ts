import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/og"],
    },
    sitemap: "https://cachewithme.in/sitemap.xml",
  };
}