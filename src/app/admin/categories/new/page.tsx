"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CategoryForm from "@/components/admin/CategoryForm";
import type { Category } from "@/lib/types";
import { useAdmin } from "../../admin-shared";

export default function NewCategoryPage() {
  const router = useRouter();
  const { db, save, saving } = useAdmin();
  const [category, setCategory] = useState<Category>({ slug: "", name: "", description: "" });

  async function onSave() {
    if (!category.slug.trim() || !category.name.trim()) return alert("Slug and name are required.");
    if (category.slug === "new") return alert("“new” is a reserved slug.");
    if (db.categories.some((x) => x.slug === category.slug)) return alert("Slug already exists.");
    await save({ ...db, categories: [...db.categories, category] });
    router.push("/admin/categories");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">New category</h2>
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
