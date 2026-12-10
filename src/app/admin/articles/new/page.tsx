"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ArticleForm from "@/components/admin/ArticleForm";
import { emptyArticle, slugify, useAdmin } from "../../admin-shared";

export default function NewArticlePage() {
  const router = useRouter();
  const { db, save, saving } = useAdmin();
  const [article, setArticle] = useState(() => emptyArticle(db.categories));

  async function onSave() {
    const a = { ...article };
    if (!a.title.trim()) return alert("Title is required.");
    if (!a.slug.trim()) a.slug = slugify(a.title);
    if (a.slug === "new") a.slug = `${a.slug}-${Date.now().toString(36)}`;
    if (db.articles.some((x) => x.slug === a.slug)) return alert("Slug already exists.");
    a.updatedAt = new Date().toISOString();
    if (a.status === "published" && !a.publishedAt) a.publishedAt = new Date().toISOString();
    await save({ ...db, articles: [a, ...db.articles] });
    router.push("/admin/articles");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">New article</h2>
        <Link href="/admin/articles" className="text-sm font-bold text-navy/60">← Back to list</Link>
      </div>
      <ArticleForm article={article} setArticle={setArticle} categories={db.categories} />
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3.5 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save article"}</button>
        <Link href="/admin/articles" className="rounded-full border border-navy/15 px-8 py-3.5 font-heading text-sm font-bold">Cancel</Link>
      </div>
    </div>
  );
}
