"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import CategoryForm from "@/components/admin/CategoryForm";
import type { Category } from "@/lib/types";
import { useAdmin } from "../../../admin-shared";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const { db, save, saving } = useAdmin();
  const original = db.categories.find((x) => x.slug === params.slug);
  const [category, setCategory] = useState<Category | null>(() => (original ? { ...original } : null));

  if (!original || !category) {
    return (
      <div className="grid gap-4">
        <h2 className="font-heading text-xl font-bold">Category not found</h2>
        <p className="text-sm text-navy/60">No category with slug “{params.slug}”.</p>
        <Link href="/admin/categories" className="text-sm font-bold text-teal">← Back to list</Link>
      </div>
    );
  }

  async function onSave() {
    if (!category) return;
    if (!category.slug.trim() || !category.name.trim()) return alert("Slug and name are required.");
    await save({ ...db, categories: db.categories.map((x) => (x.slug === params.slug ? category : x)) });
    router.push("/admin/categories");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit category</h2>
        <Link href="/admin/categories" className="text-sm font-bold text-navy/60">← Back to list</Link>
      </div>
      <CategoryForm category={category} setCategory={setCategory} />
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save category"}</button>
        <Link href="/admin/categories" className="rounded-full border border-navy/15 px-8 py-3 font-heading text-sm font-bold">Cancel</Link>
      </div>
    </div>
  );
}
