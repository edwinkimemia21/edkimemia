"use client";

import { useState } from "react";
import type { SiteMeta } from "@/lib/types";
import { inputCls, useAdmin } from "../admin-shared";

export default function AdminSeoPage() {
  const { db, save } = useAdmin();
  const [meta, setMeta] = useState<SiteMeta>(db.siteMeta);

  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-xl font-bold">SEO & site metadata</h2>
      <label className="block text-sm font-bold">Site name<input value={meta.siteName} onChange={(e) => setMeta({ ...meta, siteName: e.target.value })} className={inputCls} /></label>
      <label className="block text-sm font-bold">Tagline<input value={meta.tagline} onChange={(e) => setMeta({ ...meta, tagline: e.target.value })} className={inputCls} /></label>
      <label className="block text-sm font-bold">Default description<textarea value={meta.description} onChange={(e) => setMeta({ ...meta, description: e.target.value })} rows={3} className={inputCls} /></label>
      <label className="block text-sm font-bold">Canonical URL<input value={meta.url} onChange={(e) => setMeta({ ...meta, url: e.target.value })} className={inputCls} /></label>
      <button onClick={() => save({ ...db, siteMeta: meta })} className="justify-self-start rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white">Save SEO</button>
    </div>
  );
}
