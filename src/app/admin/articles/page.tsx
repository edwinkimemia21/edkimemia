"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Article, Category } from "@/lib/types";
import { emptyArticle, inputCls, slugify, StatusPill, useAdmin } from "../admin-shared";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function AdminArticlesPage() {
  const { db, save, saving } = useAdmin();
  const [editing, setEditing] = useState<Article | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const list = db.articles.filter((a) => {
    if (filter !== "all" && a.status !== filter) return false;
    const needle = search.trim().toLowerCase();
    if (!needle) return true;
    return [a.title, a.slug, a.category, ...(a.tags || [])].join(" ").toLowerCase().includes(needle);
  });

  function persist(a: Article, isNew: boolean) {
    if (!a.title.trim()) return alert("Title is required.");
    if (!a.slug.trim()) a.slug = slugify(a.title);
    a.updatedAt = new Date().toISOString();
    if (a.status === "published" && !a.publishedAt) a.publishedAt = new Date().toISOString();
    const next = { ...db };
    if (isNew) {
      if (next.articles.some((x) => x.slug === a.slug)) return alert("Slug already exists.");
      next.articles = [a, ...next.articles];
    } else {
      next.articles = next.articles.map((x) => (x.slug === editing?.slug || x.slug === a.slug ? a : x));
    }
    save(next);
    setEditing(null);
  }

  if (editing) {
    const isNew = !db.articles.some((x) => x.slug === editing.slug);
    return (
      <ArticleEditor
        article={editing}
        setArticle={setEditing}
        categories={db.categories}
        onSave={() => persist(editing, isNew)}
        onCancel={() => setEditing(null)}
        saving={saving}
      />
    );
  }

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
          <button onClick={() => setEditing(emptyArticle(db.categories))} className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New article</button>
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
              <button onClick={() => setEditing({ ...a, references: a.references || [], tags: a.tags || [] })} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</button>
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

function ArticleEditor({
  article, setArticle, categories, onSave, onCancel, saving,
}: {
  article: Article;
  setArticle: (a: Article) => void;
  categories: Category[];
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const set = (patch: Partial<Article>) => setArticle({ ...article, ...patch });

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit article</h2>
        <button onClick={onCancel} className="text-sm font-bold text-navy/60">← Back to list</button>
      </div>
      <label className="block font-heading text-sm font-bold">Title<input value={article.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">Slug<input value={article.slug} onChange={(e) => set({ slug: e.target.value })} className={inputCls} placeholder="auto-from-title" /></label>
        <label className="block font-heading text-sm font-bold">Category
          <select value={article.category} onChange={(e) => set({ category: e.target.value })} className={inputCls}>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
      </div>
      <label className="block font-heading text-sm font-bold">Excerpt<textarea value={article.excerpt} onChange={(e) => set({ excerpt: e.target.value })} rows={2} className={inputCls} /></label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block font-heading text-sm font-bold">Status
          <select value={article.status} onChange={(e) => set({ status: e.target.value as Article["status"] })} className={inputCls}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label className="block font-heading text-sm font-bold">Read minutes<input type="number" min={1} max={60} value={article.readMinutes} onChange={(e) => set({ readMinutes: Number(e.target.value) })} className={inputCls} /></label>
        <label className="flex items-end gap-2 pb-3 font-heading text-sm font-bold"><input type="checkbox" checked={!!article.featured} onChange={(e) => set({ featured: e.target.checked })} className="h-5 w-5" /> Featured on homepage</label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">Tags (comma-separated)<input value={article.tags.join(", ")} onChange={(e) => set({ tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} className={inputCls} /></label>
        <label className="block font-heading text-sm font-bold">Cover image URL
          <input value={article.coverImage || ""} onChange={(e) => set({ coverImage: e.target.value })} className={inputCls} placeholder="/covers/… or /uploads/… or https://…" />
          {article.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.coverImage} alt="Cover preview" className="mt-2 aspect-[16/9] w-full max-w-xs rounded-xl border border-navy/10 object-cover" loading="lazy" />
          ) : null}
        </label>
      </div>
      <label className="block font-heading text-sm font-bold">Educational video embed URL (YouTube watch/embed or mp4)<input value={article.videoUrl || ""} onChange={(e) => set({ videoUrl: e.target.value })} className={inputCls} placeholder="https://www.youtube.com/watch?v=…" /></label>
      <label className="block font-heading text-sm font-bold">Video credit (creator/channel shown under the embed)<input value={article.videoCredit || ""} onChange={(e) => set({ videoCredit: e.target.value })} className={inputCls} placeholder="e.g. Osmosis from Elsevier" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">SEO title<input value={article.seoTitle || ""} onChange={(e) => set({ seoTitle: e.target.value })} className={inputCls} /></label>
        <label className="block font-heading text-sm font-bold">SEO description<input value={article.seoDescription || ""} onChange={(e) => set({ seoDescription: e.target.value })} className={inputCls} /></label>
      </div>
      <label className="block font-heading text-sm font-bold">References (one per line)<textarea value={(article.references || []).join("\n")} onChange={(e) => set({ references: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} rows={3} className={inputCls} /></label>
      <div className="block font-heading text-sm font-bold">
        Body — rich text editor (headings, bold, lists, links, quotes, tables)
        <div data-color-mode="light" className="mt-1.5">
          <MDEditor
            value={article.body}
            onChange={(v) => set({ body: v || "" })}
            height={420}
            preview="live"
            hideToolbar={false}
            visibleDragbar={false}
          />
        </div>
      </div>
      <p className="text-sm text-navy/55">Word count: <strong>{article.body.trim() ? article.body.trim().split(/\s+/).length : 0}</strong> (AdSense needs 500+)</p>
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3.5 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save article"}</button>
        <button onClick={onCancel} className="rounded-full border border-navy/15 px-8 py-3.5 font-heading text-sm font-bold">Cancel</button>
      </div>
    </div>
  );
}
