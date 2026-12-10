"use client";

import dynamic from "next/dynamic";
import type { Article, Category } from "@/lib/types";
import { inputCls } from "@/app/admin/admin-shared";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function ArticleForm({
  article,
  setArticle,
  categories,
}: {
  article: Article;
  setArticle: (a: Article) => void;
  categories: Category[];
}) {
  const set = (patch: Partial<Article>) => setArticle({ ...article, ...patch });

  return (
    <div className="grid gap-4">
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
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">Published at (ISO, optional)<input value={article.publishedAt || ""} onChange={(e) => set({ publishedAt: e.target.value || null })} className={inputCls} placeholder="auto on first publish" /></label>
        <label className="flex items-end gap-2 pb-3 font-heading text-sm font-bold"><input type="checkbox" checked={!!article.disclaimer} onChange={(e) => set({ disclaimer: e.target.checked })} className="h-5 w-5" /> Show medical disclaimer</label>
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
    </div>
  );
}
