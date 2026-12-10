"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import BookForm from "@/components/admin/BookForm";
import type { Book } from "@/lib/types";
import { useAdmin } from "../../../admin-shared";

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { db, save, saving } = useAdmin();
  const original = (db.books || []).find((x) => x.id === params.id);
  const [book, setBook] = useState<Book | null>(() => (original ? { ...original } : null));

  if (!original || !book) {
    return (
      <div className="grid gap-4">
        <h2 className="font-heading text-xl font-bold">Book not found</h2>
        <p className="text-sm text-navy/60">No book with id “{params.id}”.</p>
        <Link href="/admin/books" className="text-sm font-bold text-teal">← Back to list</Link>
      </div>
    );
  }

  async function onSave() {
    if (!book) return;
    if (!book.title.trim()) return alert("Title is required.");
    await save({ ...db, books: (db.books || []).map((x) => (x.id === params.id ? book : x)) });
    router.push("/admin/books");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit book</h2>
        <Link href="/admin/books" className="text-sm font-bold text-navy/60">← Back to list</Link>
      </div>
      <BookForm book={book} setBook={setBook} />
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save book"}</button>
        <Link href="/admin/books" className="rounded-full border border-navy/15 px-8 py-3 font-heading text-sm font-bold">Cancel</Link>
      </div>
    </div>
  );
}
