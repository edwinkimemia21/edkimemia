"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Article, Category } from "@/lib/types";

export default function ArticlesBrowser({ articles, categories }: { articles: Article[]; categories: Category[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter((a) => {
      const okCat = cat === "all" || a.category === cat;
      if (!okCat) return false;
      if (!needle) return true;
      return [a.title, a.excerpt, a.category, ...(a.tags || [])].join(" ").toLowerCase().includes(needle);
    });
  }, [articles, q, cat]);

  return (
    <div className="mt-8 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
      <div className="grid gap-4 md:grid-cols-[1fr_240px]">
        <label className="block">
          <span className="sr-only">Search articles</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search CKD, AKI, dialysis, hypertension…"
            className="w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5 text-[15px]"
          />
        </label>
        <label className="block">
          <span className="sr-only">Filter by category</span>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5 text-[15px] font-semibold"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-navy/60" role="status">
        {results.length} result{results.length === 1 ? "" : "s"}
        {q ? (
          <>
            {" "}for “<strong>{q}</strong>”
          </>
        ) : null}
      </p>
      {results.length > 0 && (
        <ul className="mt-4 divide-y divide-navy/10">
          {results.slice(0, 6).map((a) => (
            <li key={a.slug} className="py-4">
              <Link href={`/articles/${a.slug}`} className="group block">
                <span className="font-heading font-bold text-navy group-hover:text-teal-600">{a.title}</span>
                <span className="block text-sm text-navy/60 mt-1">{a.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
