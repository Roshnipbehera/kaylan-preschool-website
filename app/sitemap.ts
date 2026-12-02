import type { MetadataRoute } from "next";
import defaultPosts from "@/data/blog/posts.json";
import defaultAuthors from "@/data/blog/authors.json";
import { SITE_URL } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/programs`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/curriculum`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/facilities`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/careers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/events`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/admissions/apply`, changeFrequency: "monthly", priority: 0.9 },
  ];

  const postRoutes: MetadataRoute.Sitemap = defaultPosts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const authorRoutes: MetadataRoute.Sitemap = defaultAuthors.map((a) => ({
    url: `${SITE_URL}/blog/author/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  return [...staticRoutes, ...postRoutes, ...authorRoutes];
}
