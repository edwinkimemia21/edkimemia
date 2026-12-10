"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PublicationForm from "@/components/admin/PublicationForm";
import type { Publication } from "@/lib/types";
import { useAdmin } from "../../admin-shared";

export default function NewPublicationPage() {
  const router = useRouter();
  const { db, save, saving } = useAdmin();
  const [publication, setPublication] = useState<Publication>({
    id: `pub-${Date.now()}`,
    title: "",
    venue: "",
    year: new Date().getFullYear().toString(),
    authors: "",
    type: "journal",
    verified: false,
  });

  async function onSave() {
    if (!publication.title.trim()) return alert("Title is required.");
    await save({ ...db, publications: [publication, ...db.publications] });
    router.push("/admin/publications");
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">New publication</h2>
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
