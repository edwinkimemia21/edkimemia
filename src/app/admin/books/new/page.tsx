"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import BookForm from "@/components/admin/BookForm";
import type { Book } from "@/lib/types";
import { useAdmin } from "../../admin-shared";

export default function NewBookPage() {
  const router = useRouter();
  const { db, save, saving } = useAdmin();
  const [book, setBook] = useState<Book>({ id: `book-${Date.now()}`, title: "", description: "", status: "forthcoming", year: "" });

  async function onSave() {
    if (!book.title.trim()) return alert("Title is required.");
    await save({ ...db, books: [book, ...(db.books || [])] });
    router.push("/admin/books");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">New book</h2>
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
