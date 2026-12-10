"use client";

import Link from "next/link";
import { StatusPill, useAdmin } from "../admin-shared";

export default function AdminPublicationsPage() {
  const { db, save } = useAdmin();
  const pubs = db.publications;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold">Publications ({pubs.length})</h2>
          <p className="text-sm text-navy/60">Only mark “verified” when a DOI or journal record has been checked. Kept for reference — the public research page was removed.</p>
        </div>
        <Link href="/admin/publications/new" className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New publication</Link>
      </div>
      <ul className="mt-4 space-y-3">
        {pubs.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-4 hover:bg-teal-50/50 transition-colors">
            <div className="min-w-0">
              <p className="font-heading font-bold truncate">{p.title || "(untitled)"} <StatusPill status={p.verified ? "published" : "draft"} /></p>
              <p className="text-xs text-navy/55 truncate">{p.authors} · {p.venue} · {p.year} · {p.type}{p.verified ? " · ✓ Verified" : ""}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/publications/${p.id}/edit`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</Link>
              <button
                onClick={() => {
                  if (!confirm(`Delete “${p.title}”?`)) return;
                  save({ ...db, publications: pubs.filter((x) => x.id !== p.id) });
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
