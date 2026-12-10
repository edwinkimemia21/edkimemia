"use client";

import Link from "next/link";
import { useAdmin } from "../admin-shared";

export default function AdminCategoriesPage() {
  const { db, save } = useAdmin();
  const cats = db.categories;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold">Categories ({cats.length})</h2>
          <p className="text-sm text-navy/60">Topics shown as filter pills on the articles page. Changing a slug orphans articles in that category.</p>
        </div>
        <Link href="/admin/categories/new" className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New category</Link>
      </div>
      <ul className="mt-4 space-y-3">
        {cats.map((c) => (
          <li key={c.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-4 hover:bg-teal-50/50 transition-colors">
            <div className="min-w-0">
              <p className="font-heading font-bold truncate">{c.name}</p>
              <p className="text-xs text-navy/55 truncate">/{c.slug} · {c.description}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/categories/${c.slug}/edit`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</Link>
              <button
                onClick={() => {
                  if (!confirm(`Delete “${c.name}”? Articles in this category will be orphaned.`)) return;
                  save({ ...db, categories: cats.filter((x) => x.slug !== c.slug) });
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
