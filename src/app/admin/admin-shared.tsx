"use client";

import { createContext, useContext } from "react";
import type { Article, Category, DbShape } from "@/lib/types";

export type AdminCtx = {
  db: DbShape;
  save: (next: DbShape) => Promise<void>;
  saving: boolean;
  notice: string;
};

export const Ctx = createContext<AdminCtx | null>(null);

export function useAdmin(): AdminCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin must be used inside AdminShell");
  return c;
}

export const inputCls =
  "mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-[15px]";

export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export function emptyArticle(categories: Category[]): Article {
  return {
    slug: "",
    title: "",
    excerpt: "",
    category: categories[0]?.slug || "kidney-health",
    tags: [],
    status: "draft",
    publishedAt: null,
    updatedAt: new Date().toISOString(),
    readMinutes: 5,
    featured: false,
    coverImage: "",
    videoUrl: "",
    seoTitle: "",
    seoDescription: "",
    references: [],
    body: "",
  };
}

export function StatusPill({ status }: { status: string }) {
  const colors: Record<string, string> = {
    published: "bg-teal-50 border-teal-100 text-teal-700",
    draft: "bg-amber-50 border-amber-200 text-amber-800",
    archived: "bg-gray-100 border-gray-300 text-gray-600",
  };
  return (
    <span className={`ml-2 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${colors[status] || colors.draft}`}>
      {status}
    </span>
  );
}
