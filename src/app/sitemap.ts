import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/content";
import { readDb } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
  const staticPages = ["", "/about", "/kidney-health", "/medical-education", "/nutrition", "/medicines", "/complications", "/chronic-diseases", "/chronic-diseases/hypertension", "/chronic-diseases/diabetes", "/books", "/guide", "/consult", "/blog", "/links", "/contact", "/privacy-policy", "/terms", "/disclaimer"];
  const articles = await getPublishedArticles();
  const db = await readDb();
  const books = (db.books || []).filter((b) => b.status === "published");
  return [
    ...staticPages.map((p) => ({
      url: `${base}${p || "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...books.map((b) => ({
      url: `${base}/books/${b.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
