"use client";

import type { Publication } from "@/lib/types";

const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";

export default function PublicationForm({
  publication,
  setPublication,
}: {
  publication: Publication;
  setPublication: (p: Publication) => void;
}) {
  const set = (patch: Partial<Publication>) => setPublication({ ...publication, ...patch });

  return (
    <div className="grid gap-2">
      <label className="block text-sm font-bold">Title
        <input value={publication.title} onChange={(e) => set({ title: e.target.value })} className={`${input} font-bold`} placeholder="Title" />
      </label>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block text-sm font-bold">Authors
          <input value={publication.authors} onChange={(e) => set({ authors: e.target.value })} className={input} placeholder="Authors" />
        </label>
        <label className="block text-sm font-bold">Venue / journal
          <input value={publication.venue} onChange={(e) => set({ venue: e.target.value })} className={input} placeholder="Venue / journal" />
        </label>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block text-sm font-bold">Year
          <input value={publication.year} onChange={(e) => set({ year: e.target.value })} className={input} placeholder="Year" />
        </label>
        <label className="block text-sm font-bold">Type
          <select value={publication.type} onChange={(e) => set({ type: e.target.value as Publication["type"] })} className={input}>
            <option value="journal">journal</option>
            <option value="conference">conference</option>
            <option value="preprint">preprint</option>
            <option value="book-chapter">book-chapter</option>
            <option value="other">other</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-bold">DOI / link
        <input value={publication.link || ""} onChange={(e) => set({ link: e.target.value })} className={input} placeholder="DOI / link" />
      </label>
      <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={publication.verified} onChange={(e) => set({ verified: e.target.checked })} className="h-4 w-4" /> Verified (DOI or journal record checked)</label>
    </div>
  );
}
