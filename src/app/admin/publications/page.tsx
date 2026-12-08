"use client";

import { useState } from "react";
import type { Publication } from "@/lib/types";
import { useAdmin } from "../admin-shared";

export default function AdminPublicationsPage() {
  const { db, save } = useAdmin();
  const [pubs, setPubs] = useState<Publication[]>(db.publications);

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Publications</h2>
      <p className="text-sm text-navy/60">Only mark “verified” when a DOI or journal record has been checked. Kept for reference — the public research page was removed.</p>
      <ul className="mt-4 space-y-3">
        {pubs.map((p, i) => (
          <li key={p.id} className="grid gap-2 rounded-2xl bg-mist p-4">
            <input value={p.title} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, title: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm font-bold" placeholder="Title" />
            <div className="grid gap-2 sm:grid-cols-2">
              <input value={p.authors} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, authors: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Authors" />
              <input value={p.venue} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, venue: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Venue / journal" />
            </div>
            <div className="grid gap-2 sm:grid-cols-4">
              <input value={p.year} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, year: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Year" />
              <select value={p.type} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, type: e.target.value as Publication["type"] }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm">
                <option value="journal">journal</option>
                <option value="conference">conference</option>
                <option value="preprint">preprint</option>
                <option value="book-chapter">book-chapter</option>
                <option value="other">other</option>
              </select>
              <input value={p.link || ""} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, link: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="DOI / link" />
              <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={p.verified} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, verified: e.target.checked }; setPubs(n); }} className="h-4 w-4" /> Verified</label>
            </div>
            <button onClick={() => setPubs(pubs.filter((_, j) => j !== i))} className="self-start text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setPubs([...pubs, { id: `pub-${Date.now()}`, title: "", venue: "", year: new Date().getFullYear().toString(), authors: "", type: "journal", verified: false }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, publications: pubs })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save publications</button>
      </div>
    </div>
  );
}
