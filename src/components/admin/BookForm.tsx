"use client";

import { useState } from "react";
import type { Book } from "@/lib/types";

const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";

export default function BookForm({
  book,
  setBook,
}: {
  book: Book;
  setBook: (b: Book) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState("");
  const set = (patch: Partial<Book>) => setBook({ ...book, ...patch });

  async function uploadPdf(file: File) {
    setUploading(true);
    setUploadErr("");
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("bookId", book.id);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Upload failed.");
      set({ pdfUrl: j.url });
    } catch (e) {
      setUploadErr(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-2">
      <input value={book.title} onChange={(e) => set({ title: e.target.value })} className={`${input} font-bold`} placeholder="Book title" />
      <input value={book.subtitle || ""} onChange={(e) => set({ subtitle: e.target.value })} className={input} placeholder="Subtitle (optional)" />
      <textarea value={book.description} onChange={(e) => set({ description: e.target.value })} rows={3} className={input} placeholder="Description" />
      <div className="grid gap-2 sm:grid-cols-4">
        <select value={book.status} onChange={(e) => set({ status: e.target.value as Book["status"] })} className={input}>
          <option value="forthcoming">forthcoming</option>
          <option value="published">published</option>
        </select>
        <input value={book.year} onChange={(e) => set({ year: e.target.value })} className={input} placeholder="Year" />
        <input value={book.isbn || ""} onChange={(e) => set({ isbn: e.target.value })} className={input} placeholder="ISBN" />
        <input value={book.coverImage || ""} onChange={(e) => set({ coverImage: e.target.value })} className={input} placeholder="Cover image URL (/books/… or /uploads/…)" />
      </div>
      {book.coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={book.coverImage} alt={`Cover preview — ${book.title}`} className="aspect-[2/3] w-24 rounded-xl border border-navy/10 object-cover" loading="lazy" />
      ) : null}
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-xs font-bold">Softcopy KSh
          <input type="number" min={0} value={book.softPrice ?? 499} onChange={(e) => set({ softPrice: Number(e.target.value) })} className={`${input} mt-1`} />
        </label>
        <label className="text-xs font-bold">Hardcopy KSh
          <input type="number" min={0} value={book.hardPrice ?? 999} onChange={(e) => set({ hardPrice: Number(e.target.value) })} className={`${input} mt-1`} />
        </label>
        <label className="text-xs font-bold">Delivery KSh
          <input type="number" min={0} value={book.deliveryFee ?? 300} onChange={(e) => set({ deliveryFee: Number(e.target.value) })} className={`${input} mt-1`} />
        </label>
      </div>
      <input value={book.link || ""} onChange={(e) => set({ link: e.target.value })} className={input} placeholder="Publisher / retailer link" />
      <div className="grid gap-2 rounded-xl border border-teal-200 bg-teal-50/50 p-3">
        <label className="text-xs font-bold text-teal-800">Softcopy PDF {book.pdfUrl ? "✓ uploaded" : "(none yet)"}
          <input value={book.pdfUrl || ""} onChange={(e) => set({ pdfUrl: e.target.value })} className={`${input} mt-1 bg-white`} placeholder="/uploads/book.pdf — auto-filled after upload" />
        </label>
        <label className="text-xs font-bold text-teal-800">Upload PDF for this book
          <input
            type="file"
            accept="application/pdf"
            disabled={uploading}
            onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadPdf(f); e.target.value = ""; }}
            className="mt-1 block w-full text-xs font-medium"
          />
        </label>
        {uploading && <p className="text-xs text-teal-700">Uploading PDF…</p>}
        {uploadErr && <p className="text-xs text-red-700" role="alert">{uploadErr}</p>}
        <p className="text-[11px] leading-4 text-teal-900/70">Delivered automatically after a successful softcopy M-Pesa payment. Keep under ~4MB for Vercel.</p>
      </div>
    </div>
  );
}
