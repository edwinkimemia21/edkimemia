"use client";

import type { Category } from "@/lib/types";

const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";

export default function CategoryForm({
  category,
  setCategory,
}: {
  category: Category;
  setCategory: (c: Category) => void;
}) {
  const set = (patch: Partial<Category>) => setCategory({ ...category, ...patch });

  return (
    <div className="grid gap-2">
      <label className="block text-sm font-bold">Slug
        <input value={category.slug} onChange={(e) => set({ slug: e.target.value })} className={input} placeholder="kidney-health" />
      </label>
      <label className="block text-sm font-bold">Name
        <input value={category.name} onChange={(e) => set({ name: e.target.value })} className={input} placeholder="Kidney health" />
      </label>
      <label className="block text-sm font-bold">Description
        <textarea value={category.description} onChange={(e) => set({ description: e.target.value })} rows={3} className={input} placeholder="Short description shown on filter pills" />
      </label>
      <p className="text-xs text-navy/55">Changing a slug orphans articles in that category.</p>
    </div>
  );
}
