"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import PublicationForm from "@/components/admin/PublicationForm";
import type { Publication } from "@/lib/types";
import { useAdmin } from "../../../admin-shared";

export default function EditPublicationPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { db, save, saving } = useAdmin();
  const original = db.publications.find((x) => x.id === params.id);
  const [publication, setPublication] = useState<Publication | null>(() => (original ? { ...original } : null));

  if (!original || !publication) {
    return (
      <div className="grid gap-4">
        <h2 className="font-heading text-xl font-bold">Publication not found</h2>
        <p className="text-sm text-navy/60">No publication with id “{params.id}”.</p>
        <Link href="/admin/publications" className="text-sm font-bold text-teal">← Back to list</Link>
      </div>
    );
  }

  async function onSave() {
    if (!publication) return;
    if (!publication.title.trim()) return alert("Title is required.");
    await save({ ...db, publications: db.publications.map((x) => (x.id === params.id ? publication : x)) });
    router.push("/admin/publications");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit publication</h2>
        <Link href="/admin/publications" className="text-sm font-bold text-navy/60">← Back to list</Link>
      </div>
      <PublicationForm publication={publication} setPublication={setPublication} />
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save publication"}</button>
        <Link href="/admin/publications" className="rounded-full border border-navy/15 px-8 py-3 font-heading text-sm font-bold">Cancel</Link>
      </div>
    </div>
  );
}
