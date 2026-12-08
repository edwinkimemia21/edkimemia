"use client";

import { useState } from "react";
import type { Category } from "@/lib/types";
import { useAdmin } from "../admin-shared";

export default function AdminCategoriesPage() {
  const { db, save } = useAdmin();
  const [cats, setCats] = useState<Category[]>(db.categories);

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Categories</h2>
      <p className="text-sm text-navy/60">Topics shown as filter pills on the articles page. Changing a slug orphans articles in that category.</p>
      <ul className="mt-4 space-y-3">
        {cats.map((c, i) => (
          <li key={c.slug + i} className="grid gap-2 rounded-2xl bg-mist p-4 sm:grid-cols-[180px_1fr_1fr_auto]">
            <input value={c.slug} onChange={(e) => { const n = [...cats]; n[i] = { ...c, slug: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="slug" />
            <input value={c.name} onChange={(e) => { const n = [...cats]; n[i] = { ...c, name: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Name" />
            <input value={c.description} onChange={(e) => { const n = [...cats]; n[i] = { ...c, description: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Description" />
            <button onClick={() => setCats(cats.filter((_, j) => j !== i))} className="text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setCats([...cats, { slug: "", name: "", description: "" }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, categories: cats.filter((c) => c.slug && c.name) })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save categories</button>
      </div>
    </div>
  );
}
