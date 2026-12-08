import { readDb } from "./store";
import type { Article } from "./types";

export async function getPublishedArticles(): Promise<Article[]> {
  const db = await readDb();
  return db.articles
    .filter((a) => a.status === "published")
    .sort((a, b) => String(b.publishedAt || b.updatedAt).localeCompare(String(a.publishedAt || a.updatedAt)));
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const db = await readDb();
  return db.articles.find((a) => a.slug === slug && a.status === "published") ?? null;
}

export function estimateReadMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const MEDICAL_DISCLAIMER =
  "Educational content only — not medical advice. This website provides general health information for learning purposes and is not a substitute for professional diagnosis or treatment. Always seek the advice of your clinician with questions about a medical condition.";

export function articleJsonLd(article: Article, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Person", name: "ED Kimemia", url: "https://edkimemia.co.ke/about" },
    mainEntityOfPage: url,
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "ED Kimemia",
    url: "https://edkimemia.co.ke",
    jobTitle: "Healthcare professional and nephrology educator",
    knowsAbout: ["Nephrology", "Chronic Kidney Disease", "Hypertension", "Diabetes", "Medical Education"],
  };
}
