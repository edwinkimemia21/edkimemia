"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { DbShape } from "@/lib/types";
import { Ctx } from "./admin-shared";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/books", label: "Books" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/biography", label: "Biography" },
  { href: "/admin/seo", label: "SEO" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/publications", label: "Publications" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [db, setDb] = useState<DbShape | null>(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/content");
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    setDb((await res.json()) as DbShape);
    setAuthed(true);
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    setMobileNav(false);
    setNotice("");
  }, [pathname]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setLoginError("");
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    setBusy(false);
    if (!res.ok) {
      setLoginError("Incorrect email or password. Try again.");
      return;
    }
    setEmail("");
    setPassword("");
    await load();
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthed(false);
    setDb(null);
  }

  async function save(next: DbShape) {
    setSaving(true);
    setNotice("");
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    setSaving(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setNotice(j.error || "Save failed.");
      return;
    }
    setDb(next);
    setNotice("Saved ✓ — changes are live (revalidate may take up to a minute on CDN).");
  }

  if (authed === null) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-center gap-3 text-navy/60">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-navy/20 border-t-teal" aria-hidden />
          Loading admin…
        </div>
      </div>
    );
  }

  if (!authed || !db) {
    return (
      <div className="mx-auto max-w-md px-5 py-16 md:py-20">
        <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card">
          <div className="bg-gradient-to-br from-navy-900 via-navy to-teal-700 px-8 py-8 text-white">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">ED Kimemia · Secure admin</p>
            <h1 className="mt-2 font-heading text-2xl font-bold">Welcome back</h1>
            <p className="mt-1 text-sm text-white/70">Sign in to manage articles, books and site content.</p>
          </div>
          <form onSubmit={login} className="grid gap-4 p-8">
            <label className="block">
              <span className="font-heading text-sm font-bold">Admin email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="username"
                className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5"
              />
            </label>
            <label className="block">
              <span className="font-heading text-sm font-bold">Admin password</span>
              <span className="relative mt-2 block">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  className="w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5 pr-20"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-bold text-teal hover:bg-teal-50"
                >
                  {showPw ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            {loginError && <p className="rounded-2xl bg-red-50 border border-red-200 p-3 text-sm text-red-800" role="alert">{loginError}</p>}
            <button disabled={busy} className="rounded-full bg-navy px-6 py-3.5 font-heading text-sm font-bold text-white hover:bg-navy-700 disabled:opacity-50">
              {busy ? "Signing in…" : "Sign in"}
            </button>
            <p className="text-xs leading-5 text-navy/50">
              Protected by password + signed HttpOnly session cookie.{" "}
              <a href="/" className="font-bold text-teal underline">← Back to site</a>
            </p>
          </form>
        </div>
      </div>
    );
  }

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(href + "/");

  return (
    <Ctx.Provider value={{ db, save, saving, notice }}>
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Admin dashboard</p>
            <h1 className="font-heading text-3xl font-bold">Content management</h1>
          </div>
          <div className="flex gap-2">
            <a href="/" target="_blank" className="rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold hover:border-teal">View site ↗</a>
            <button onClick={logout} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-700">Sign out</button>
            <button
              onClick={() => setMobileNav(!mobileNav)}
              className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold md:hidden"
              aria-expanded={mobileNav}
            >
              {mobileNav ? "✕ Menu" : "☰ Menu"}
            </button>
          </div>
        </div>

        {notice && <p className="mt-4 rounded-2xl bg-teal-50 border border-teal-100 p-4 text-sm" role="status">{notice}</p>}

        <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr] md:items-start">
          <nav
            aria-label="Admin sections"
            className={`${mobileNav ? "grid" : "hidden"} gap-1 rounded-3xl border border-navy/10 bg-white p-3 shadow-card md:grid md:sticky md:top-24`}
          >
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  isActive(n.href) ? "bg-teal text-white" : "text-navy/70 hover:bg-mist"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="min-w-0 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
            {children}
          </div>
        </div>
      </div>
    </Ctx.Provider>
  );
}
