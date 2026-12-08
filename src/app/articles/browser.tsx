"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/cards";
import type { Article, Category } from "@/lib/types";

export default function ArticlesBrowser({ articles, categories }: { articles: Article[]; categories: Category[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (cat !== "all" && a.category !== cat) return false;
      if (!needle) return true;
      return [a.title, a.excerpt, a.category, ...(a.tags || [])].join(" ").toLowerCase().includes(needle);
    });
  }, [articles, q, cat]);

  const featured = cat === "all" && !q.trim() ? results.find((a) => a.featured) ?? results[0] : null;
  const rest = featured ? results.filter((a) => a.slug !== featured.slug) : results;
  const grouped = useMemo(() => {
    if (cat !== "all" || q.trim()) return [];
    return categories
      .map((c) => ({ category: c, items: articles.filter((a) => a.category === c.slug).slice(0, 3) }))
      .filter((g) => g.items.length > 0);
  }, [articles, categories, cat, q]);

  return (
    <div className="mt-8">
      {/* Search + category pills */}
      <div className="rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <label className="block">
            <span className="sr-only">Search articles</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search CKD, AKI, dialysis, hypertension…"
              className="w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5 text-[15px] focus:border-teal focus:outline-none"
            />
          </label>
          <p className="text-sm text-navy/60 md:text-right" role="status">
            <strong className="text-navy">{results.length}</strong> result{results.length === 1 ? "" : "s"}
            {q ? <> for “<strong>{q}</strong>”</> : null}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter by topic">
          <button
            onClick={() => setCat("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              cat === "all" ? "bg-navy text-white" : "bg-mist text-navy/70 hover:bg-teal-50 hover:text-teal-700"
            }`}
          >
            All ({articles.length})
          </button>
          {categories.map((c) => {
            const n = articles.filter((a) => a.category === c.slug).length;
            return (
              <button
                key={c.slug}
                onClick={() => setCat(c.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  cat === c.slug ? "bg-teal text-white" : "bg-mist text-navy/70 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                {c.name} ({n})
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured article */}
      {featured && (
        <Link
          href={`/articles/${featured.slug}`}
          className="card-hover group mt-8 grid overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card md:grid-cols-2"
        >
          <span className="relative block min-h-[240px] overflow-hidden bg-mist">
            {featured.coverImage ? (
              <Image
                src={featured.coverImage}
                alt={featured.title}
                width={800}
                height={450}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : null}
            <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
              ★ Featured
            </span>
          </span>
          <span className="flex flex-col justify-center p-7 md:p-10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal">
              {featured.category.replace(/-/g, " ")} · {featured.readMinutes} min read
            </span>
            <span className="mt-3 font-heading text-2xl md:text-3xl font-bold leading-tight text-navy group-hover:text-teal-600">
              {featured.title}
            </span>
            <span className="mt-3 text-[15px] leading-7 text-navy/70">{featured.excerpt}</span>
            <span className="mt-5 text-sm font-bold text-teal">Read featured article →</span>
          </span>
        </Link>
      )}

      {/* Results grid */}
      <div className="mt-8">
        <h2 className="font-heading text-xl font-bold">
          {q ? `Results for “${q}”` : cat === "all" ? "Latest articles" : categories.find((c) => c.slug === cat)?.name}
        </h2>
        {rest.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-navy/20 bg-white p-10 text-center text-navy/60">
            No articles match. Try a different search or topic.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        )}
      </div>

      {/* Browse by topic sections (only when not filtering) */}
      {grouped.length > 0 && (
        <div className="mt-12 space-y-10">
          {grouped.map(({ category, items }) => (
            <section key={category.slug} id={category.slug} className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">{items.length} articles</p>
                  <h3 className="mt-1 font-heading text-2xl font-bold">{category.name}</h3>
                  <p className="mt-1 text-sm text-navy/60">{category.description}</p>
                </div>
                <button onClick={() => setCat(category.slug)} className="text-sm font-bold text-teal underline">
                  View all →
                </button>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {items.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
