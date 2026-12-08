"use client";

import { useState } from "react";
import type { Biography } from "@/lib/types";
import { inputCls, useAdmin } from "../admin-shared";

export default function AdminBiographyPage() {
  const { db, save } = useAdmin();
  const [bio, setBio] = useState<Biography>(db.biography);

  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-xl font-bold">Professional biography</h2>
      <p className="text-sm text-navy/60">Shown on the About page and homepage intro.</p>
      <label className="block text-sm font-bold">Full name<input value={bio.fullName} onChange={(e) => setBio({ ...bio, fullName: e.target.value })} className={inputCls} /></label>
      <label className="block text-sm font-bold">Tagline<input value={bio.tagline} onChange={(e) => setBio({ ...bio, tagline: e.target.value })} className={inputCls} /></label>
      <label className="block text-sm font-bold">Intro<textarea value={bio.intro} onChange={(e) => setBio({ ...bio, intro: e.target.value })} rows={2} className={inputCls} /></label>
      <label className="block text-sm font-bold">Long bio (one paragraph per blank line)<textarea value={bio.bioLong.join("\n\n")} onChange={(e) => setBio({ ...bio, bioLong: e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean) })} rows={6} className={inputCls} /></label>
      <label className="block text-sm font-bold">Research interests (one per line)<textarea value={bio.researchInterests.join("\n")} onChange={(e) => setBio({ ...bio, researchInterests: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} rows={4} className={inputCls} /></label>
      <button onClick={() => save({ ...db, biography: bio })} className="justify-self-start rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white">Save biography</button>
    </div>
  );
}
