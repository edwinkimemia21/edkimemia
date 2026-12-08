"use client";

import { useState } from "react";
import type { Book } from "@/lib/types";
import { useAdmin } from "../admin-shared";

export default function AdminBooksPage() {
  const { db, save } = useAdmin();
  const [books, setBooks] = useState<Book[]>(db.books || []);
  const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";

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
            <button onClick={() => setBooks(books.filter((_, j) => j !== i))} className="self-start text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setBooks([...books, { id: `book-${Date.now()}`, title: "", description: "", status: "forthcoming", year: "" }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, books: books.filter((b) => b.title.trim()) })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save books</button>
      </div>
    </div>
  );
}
