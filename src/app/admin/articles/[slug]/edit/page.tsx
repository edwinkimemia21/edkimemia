"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import ArticleForm from "@/components/admin/ArticleForm";
import type { Article } from "@/lib/types";
import { useAdmin } from "../../../admin-shared";

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const { db, save, saving } = useAdmin();
  const original = db.articles.find((x) => x.slug === params.slug);
  const [article, setArticle] = useState<Article | null>(() =>
    original ? { ...original, references: original.references || [], tags: original.tags || [] } : null
  );

  if (!original || !article) {
    return (
      <div className="grid gap-4">
        <h2 className="font-heading text-xl font-bold">Article not found</h2>
        <p className="text-sm text-navy/60">No article with slug “{params.slug}”.</p>
        <Link href="/admin/articles" className="text-sm font-bold text-teal">← Back to list</Link>
      </div>
    );
  }

  async function onSave() {
    if (!article) return;
    const a = { ...article };
    if (!a.title.trim()) return alert("Title is required.");
    if (!a.slug.trim()) return alert("Slug is required.");
    a.updatedAt = new Date().toISOString();
    if (a.status === "published" && !a.publishedAt) a.publishedAt = new Date().toISOString();
    await save({ ...db, articles: db.articles.map((x) => (x.slug === params.slug ? a : x)) });
    router.push("/admin/articles");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit article</h2>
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
