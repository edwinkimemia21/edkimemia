"use client";

import Link from "next/link";
import { useAdmin } from "./admin-shared";

const SECTIONS = [
  { href: "/admin/orders", title: "Orders", desc: "M-Pesa payments, receipts and softcopy delivery status." },
  { href: "/admin/articles", title: "Articles", desc: "Write, edit, publish and feature blog posts with covers and video." },
  { href: "/admin/books", title: "Books", desc: "Manage titles, covers, prices and M-Pesa checkout details." },
  { href: "/admin/categories", title: "Categories", desc: "Organise the library topics shown on the articles page." },
  { href: "/admin/biography", title: "Biography", desc: "Update the About page bio, interests and background." },
  { href: "/admin/seo", title: "SEO", desc: "Site name, tagline and canonical URL for search." },
  { href: "/admin/media", title: "Media", desc: "Upload cover images and artwork for articles and books." },
  { href: "/admin/publications", title: "Publications", desc: "Verified publication records (kept for reference)." },
];

export default function AdminDashboard() {
  const { db } = useAdmin();
  const published = db.articles.filter((a) => a.status === "published").length;
  const drafts = db.articles.filter((a) => a.status === "draft").length;
  const publishedBooks = (db.books || []).filter((b) => b.status === "published").length;

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Overview</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-teal-50 border border-teal-100 p-5">
          <p className="font-heading text-3xl font-bold text-teal-700">{published}</p>
          <p className="text-sm font-bold text-navy/60">Published articles</p>
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
          <p className="font-heading text-3xl font-bold text-amber-800">{drafts}</p>
          <p className="text-sm font-bold text-navy/60">Drafts</p>
        </div>
        <div className="rounded-2xl bg-mist border border-navy/10 p-5">
          <p className="font-heading text-3xl font-bold text-navy">{publishedBooks}</p>
          <p className="text-sm font-bold text-navy/60">Books live</p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link key={s.href} href={s.href} className="group rounded-2xl bg-mist p-5 hover:bg-teal-50 transition-colors">
            <span className="font-heading font-bold text-navy group-hover:text-teal-700">{s.title} →</span>
            <span className="mt-1 block text-sm text-navy/60">{s.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
