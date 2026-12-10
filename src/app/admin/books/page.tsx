"use client";

import { useState } from "react";
import type { Book } from "@/lib/types";
import { useAdmin } from "../admin-shared";

export default function AdminBooksPage() {
  const { db, save } = useAdmin();
  const [books, setBooks] = useState<Book[]>(db.books || []);
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadErr, setUploadErr] = useState("");
  const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";

  async function uploadPdf(bookId: string, file: File) {
    setUploading(bookId);
    setUploadErr("");
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("bookId", bookId);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Upload failed.");
      setBooks(books.map((b) => (b.id === bookId ? { ...b, pdfUrl: j.url } : b)));
    } catch (e) {
      setUploadErr(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(null);
    }
  }

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Authored books</h2>
      <p className="text-sm text-navy/60">Your own books only. List a title as published only once confirmed (ISBN / publisher record).</p>
      <ul className="mt-4 space-y-3">
        {books.map((b, i) => (
          <li key={b.id} className="grid gap-2 rounded-2xl bg-mist p-4">
            <input value={b.title} onChange={(e) => { const n = [...books]; n[i] = { ...b, title: e.target.value }; setBooks(n); }} className={`${input} font-bold`} placeholder="Book title" />
            <input value={b.subtitle || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, subtitle: e.target.value }; setBooks(n); }} className={input} placeholder="Subtitle (optional)" />
            <textarea value={b.description} onChange={(e) => { const n = [...books]; n[i] = { ...b, description: e.target.value }; setBooks(n); }} rows={3} className={input} placeholder="Description" />
            <div className="grid gap-2 sm:grid-cols-4">
              <select value={b.status} onChange={(e) => { const n = [...books]; n[i] = { ...b, status: e.target.value as Book["status"] }; setBooks(n); }} className={input}>
                <option value="forthcoming">forthcoming</option>
                <option value="published">published</option>
              </select>
              <input value={b.year} onChange={(e) => { const n = [...books]; n[i] = { ...b, year: e.target.value }; setBooks(n); }} className={input} placeholder="Year" />
              <input value={b.isbn || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, isbn: e.target.value }; setBooks(n); }} className={input} placeholder="ISBN" />
              <input value={b.coverImage || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, coverImage: e.target.value }; setBooks(n); }} className={input} placeholder="Cover image URL (/books/… or /uploads/…)" />
            </div>
            {b.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.coverImage} alt={`Cover preview — ${b.title}`} className="aspect-[2/3] w-24 rounded-xl border border-navy/10 object-cover" loading="lazy" />
            ) : null}
            <div className="grid gap-2 sm:grid-cols-3">
              <label className="text-xs font-bold">Softcopy KSh
                <input type="number" min={0} value={b.softPrice ?? 499} onChange={(e) => { const n = [...books]; n[i] = { ...b, softPrice: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
              <label className="text-xs font-bold">Hardcopy KSh
                <input type="number" min={0} value={b.hardPrice ?? 999} onChange={(e) => { const n = [...books]; n[i] = { ...b, hardPrice: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
              <label className="text-xs font-bold">Delivery KSh
                <input type="number" min={0} value={b.deliveryFee ?? 300} onChange={(e) => { const n = [...books]; n[i] = { ...b, deliveryFee: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
            </div>
            <input value={b.link || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, link: e.target.value }; setBooks(n); }} className={input} placeholder="Publisher / retailer link" />
            <div className="grid gap-2 rounded-xl border border-teal-200 bg-teal-50/50 p-3">
              <label className="text-xs font-bold text-teal-800">Softcopy PDF {b.pdfUrl ? "✓ uploaded" : "(none yet)"}
                <input value={b.pdfUrl || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, pdfUrl: e.target.value }; setBooks(n); }} className={`${input} mt-1 bg-white`} placeholder="/uploads/book.pdf — auto-filled after upload" />
              </label>
              <label className="text-xs font-bold text-teal-800">Upload PDF for this book
                <input
                  type="file"
                  accept="application/pdf"
                  disabled={uploading === b.id}
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadPdf(b.id, f); e.target.value = ""; }}
                  className="mt-1 block w-full text-xs font-medium"
                />
              </label>
              {uploading === b.id && <p className="text-xs text-teal-700">Uploading PDF…</p>}
              <p className="text-[11px] leading-4 text-teal-900/70">Delivered automatically after a successful softcopy M-Pesa payment. Keep under ~4MB for Vercel. Remember to Save books.</p>
            </div>
            <button onClick={() => setBooks(books.filter((_, j) => j !== i))} className="self-start text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setBooks([...books, { id: `book-${Date.now()}`, title: "", description: "", status: "forthcoming", year: "" }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, books: books.filter((b) => b.title.trim()) })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save books</button>
      </div>
      {uploadErr && <p className="mt-3 text-sm text-red-700" role="alert">{uploadErr}</p>}
    </div>
  );
}
