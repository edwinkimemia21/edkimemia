"use client";

import Link from "next/link";
import { StatusPill, useAdmin } from "../admin-shared";

export default function AdminBooksPage() {
  const { db, save } = useAdmin();
  const books = db.books || [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold">Authored books ({books.length})</h2>
          <p className="text-sm text-navy/60">Your own books only. List a title as published only once confirmed (ISBN / publisher record).</p>
        </div>
        <Link href="/admin/books/new" className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New book</Link>
      </div>
      <ul className="mt-4 space-y-3">
        {books.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-4 hover:bg-teal-50/50 transition-colors">
            <div className="flex min-w-0 items-center gap-3">
              {b.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.coverImage} alt="" className="h-16 w-11 shrink-0 rounded-lg object-cover ring-1 ring-navy/10" loading="lazy" />
              ) : (
                <span className="flex h-16 w-11 shrink-0 items-center justify-center rounded-lg bg-navy/10 text-[10px] font-bold text-navy/50">NO COVER</span>
              )}
              <div className="min-w-0">
                <p className="font-heading font-bold truncate">{b.title || "(untitled)"} <StatusPill status={b.status} /></p>
                <p className="text-xs text-navy/55 truncate">KSh {(b.softPrice ?? 499).toLocaleString()} soft · KSh {(b.hardPrice ?? 999).toLocaleString()} hard {b.pdfUrl ? "· PDF ✓" : "· no PDF"}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/books/${b.id}/edit`} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</Link>
              <a href={`/books/${b.id}`} target="_blank" className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">View</a>
              <button
                onClick={() => {
                  if (!confirm(`Delete “${b.title}”?`)) return;
                  save({ ...db, books: books.filter((x) => x.id !== b.id) });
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
