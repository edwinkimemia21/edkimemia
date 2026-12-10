"use client";

import { useState } from "react";

export default function AdminMediaPage() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const form = e.currentTarget;
    const res = await fetch("/api/admin/upload", { method: "POST", body: new FormData(form) });
    setBusy(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setErr(j.error || "Upload failed.");
      return;
    }
    const j = await res.json();
    setUrl(j.url);
    form.reset();
  }

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">File uploads</h2>
      <p className="text-sm text-navy/60">Images: PNG, JPEG, WEBP, GIF, SVG · max 5MB · stored in <code>/public/uploads</code>. PDFs: max 20MB (keep under ~4MB for Vercel) · stored durably for paid softcopy delivery. For book PDFs prefer Admin → Books → Upload PDF so the file is linked to the book.</p>
      <form onSubmit={upload} className="mt-4 flex flex-wrap gap-3">
        <input type="file" name="file" accept="image/*,application/pdf" required className="rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-sm" />
        <button disabled={busy} className="rounded-full bg-teal px-6 py-3 text-sm font-bold text-white disabled:opacity-50">{busy ? "Uploading…" : "Upload"}</button>
      </form>
      {err && <p className="mt-3 text-sm text-red-700" role="alert">{err}</p>}
      {url && (
        <div className="mt-3 rounded-2xl bg-teal-50 border border-teal-100 p-4 text-sm">
          <p>Uploaded: <code className="font-bold break-all">{url}</code></p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Uploaded preview" className="mt-3 max-w-xs rounded-xl border border-navy/10" loading="lazy" />
        </div>
      )}
    </div>
  );
}
