"use client";

import Link from "next/link";
import { useState } from "react";
import { StatusPill, useAdmin } from "../admin-shared";

export default function AdminArticlesPage() {
  const { db, save } = useAdmin();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const list = db.articles.filter((a) => {
    if (filter !== "all" && a.status !== filter) return false;
    const needle = search.trim().toLowerCase();
    if (!needle) return true;
    return [a.title, a.slug, a.category, ...(a.tags || [])].join(" ").toLowerCase().includes(needle);
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-bold">Articles ({list.length}/{db.articles.length})</h2>
        <div className="flex flex-wrap gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, slug, tag…"
            className="rounded-full border border-navy/15 bg-mist px-4 py-2 text-sm"
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full border border-navy/15 px-4 py-2 text-sm font-bold">
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="archived">Archived</option>
          </select>
          <Link href="/admin/articles/new" className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New article</Link>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {list.map((a) => (
          <li key={a.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-4 hover:bg-teal-50/50 transition-colors">
            <div className="flex min-w-0 items-center gap-3">
              {a.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.coverImage} alt="" className="h-12 w-20 shrink-0 rounded-lg object-cover ring-1 ring-navy/10" loading="lazy" />
              ) : (
                <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-navy/10 text-[10px] font-bold text-navy/50">NO COVER</span>
              )}
              <div className="min-w-0">
                <p className="font-heading font-bold truncate">{a.title || "(untitled)"} <StatusPill status={a.status} /></p>
                <p className="text-xs text-navy/55 truncate">/{a.slug} · {a.category} · {a.readMinutes} min {a.featured ? "· ★ Featured" : ""}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/articles/${a.slug}/edit`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</Link>
              <a href={a.status === "published" ? `/blog/${a.slug}` : "#"} target="_blank" className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">View</a>
              <button
                onClick={() => {
                  if (!confirm(`Delete “${a.title}”?`)) return;
                  save({ ...db, articles: db.articles.filter((x) => x.slug !== a.slug) });
                }}
                className="rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
