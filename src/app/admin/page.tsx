"use client";

import { useEffect, useState } from "react";
import type { Article, Biography, Book, Category, DbShape, Publication, SiteMeta } from "@/lib/types";

type Tab = "articles" | "categories" | "publications" | "books" | "biography" | "seo" | "media";

const emptyArticle = (categories: Category[]): Article => ({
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
});

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [db, setDb] = useState<DbShape | null>(null);
  const [tab, setTab] = useState<Tab>("articles");
  const [editing, setEditing] = useState<Article | null>(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/content");
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    const json = (await res.json()) as DbShape;
    setDb(json);
    setAuthed(true);
  }

  useEffect(() => {
    load();
  }, []);

  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setLoginError("");
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (!res.ok) {
      setLoginError("Incorrect password. Try again.");
      return;
    }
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
              Protected by password + signed HttpOnly session cookie. Set <code>ADMIN_PASSWORD</code> and{" "}
              <code>ADMIN_SECRET</code> in production. <a href="/" className="font-bold text-teal underline">← Back to site</a>
            </p>
          </form>
        </div>
      </div>
    );
  }

  const published = db.articles.filter((a) => a.status === "published").length;
  const drafts = db.articles.filter((a) => a.status === "draft").length;
  const publishedBooks = (db.books || []).filter((b) => b.status === "published").length;

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Admin dashboard</p>
          <h1 className="font-heading text-3xl font-bold">Content management</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-teal-700">{published} published</span>
            <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-800">{drafts} drafts</span>
            <span className="rounded-full bg-mist border border-navy/10 px-3 py-1 text-navy/70">{publishedBooks} books live</span>
          </div>
        </div>
        <div className="flex gap-2">
          <a href="/" target="_blank" className="rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold hover:border-teal">View site ↗</a>
          <button onClick={logout} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-700">Sign out</button>
        </div>
      </div>

      {notice && <p className="mt-4 rounded-2xl bg-teal-50 border border-teal-100 p-4 text-sm" role="status">{notice}</p>}

      <div className="sticky top-[68px] z-30 -mx-5 mt-6 bg-mist/90 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex gap-2 overflow-x-auto">
          {(["articles", "books", "categories", "biography", "seo", "media", "publications"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setEditing(null); }}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold capitalize transition-colors ${tab === t ? "bg-teal text-white shadow-card" : "bg-white border border-navy/15 hover:border-teal"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
        {tab === "articles" && (
          <ArticlesTab db={db} editing={editing} setEditing={setEditing} save={save} saving={saving} />
        )}
        {tab === "categories" && <CategoriesTab db={db} save={save} />}
        {tab === "publications" && <PublicationsTab db={db} save={save} />}
        {tab === "books" && <BooksTab db={db} save={save} />}
        {tab === "biography" && <BiographyTab db={db} save={save} />}
        {tab === "seo" && <SeoTab db={db} save={save} />}
        {tab === "media" && <MediaTab />}
      </div>
    </div>
  );
}

function ArticlesTab({
  db, editing, setEditing, save, saving,
}: {
  db: DbShape;
  editing: Article | null;
  setEditing: (a: Article | null) => void;
  save: (d: DbShape) => void;
  saving: boolean;
}) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const list = db.articles.filter((a) => {
    if (filter !== "all" && a.status !== filter) return false;
    const needle = search.trim().toLowerCase();
    if (!needle) return true;
    return [a.title, a.slug, a.category, ...(a.tags || [])].join(" ").toLowerCase().includes(needle);
  });

  function slugify(s: string) {
    return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  function persist(a: Article, isNew: boolean) {
    if (!a.title.trim()) return alert("Title is required.");
    if (!a.slug.trim()) a.slug = slugify(a.title);
    a.updatedAt = new Date().toISOString();
    if (a.status === "published" && !a.publishedAt) a.publishedAt = new Date().toISOString();
    const next = { ...db };
    if (isNew) {
      if (next.articles.some((x) => x.slug === a.slug)) return alert("Slug already exists.");
      next.articles = [a, ...next.articles];
    } else {
      next.articles = next.articles.map((x) => (x.slug === editing?.slug || x.slug === a.slug ? a : x));
    }
    save(next);
    setEditing(null);
  }

  if (editing) {
    const isNew = !db.articles.some((x) => x.slug === editing.slug);
    return <ArticleEditor article={editing} setArticle={setEditing} categories={db.categories} onSave={() => persist(editing, isNew)} onCancel={() => setEditing(null)} saving={saving} />;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-bold">Articles ({list.length}/{db.articles.length})</h2>
        <div className="flex flex-wrap gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, slug, tag…"
            className="rounded-full border border-navy/15 bg-mist px-4 py-2 text-sm"
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full border border-navy/15 px-4 py-2 text-sm font-bold">
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="archived">Archived</option>
          </select>
          <button onClick={() => setEditing(emptyArticle(db.categories))} className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white hover:bg-teal-600">+ New article</button>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {list.map((a) => (
          <li key={a.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-4 hover:bg-teal-50/50 transition-colors">
            <div className="flex min-w-0 items-center gap-3">
              {a.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.coverImage} alt="" className="h-12 w-20 shrink-0 rounded-lg object-cover ring-1 ring-navy/10" loading="lazy" />
              ) : (
                <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-navy/10 text-[10px] font-bold text-navy/50">NO COVER</span>
              )}
              <div className="min-w-0">
                <p className="font-heading font-bold truncate">{a.title || "(untitled)"} <StatusPill status={a.status} /></p>
                <p className="text-xs text-navy/55 truncate">/{a.slug} · {a.category} · {a.readMinutes} min {a.featured ? "· ★ Featured" : ""}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing({ ...a, references: a.references || [], tags: a.tags || [] })} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">Edit</button>
              <a href={a.status === "published" ? `/articles/${a.slug}` : "#"} target="_blank" className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-bold">View</a>
              <button
                onClick={() => {
                  if (!confirm(`Delete “${a.title}”?`)) return;
                  save({ ...db, articles: db.articles.filter((x) => x.slug !== a.slug) });
                }}
                className="rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const colors: Record<string, string> = {
    published: "bg-teal-50 border-teal-100 text-teal-700",
    draft: "bg-amber-50 border-amber-200 text-amber-800",
    archived: "bg-gray-100 border-gray-300 text-gray-600",
  };
  return <span className={`ml-2 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${colors[status] || colors.draft}`}>{status}</span>;
}

function ArticleEditor({
  article, setArticle, categories, onSave, onCancel, saving,
}: {
  article: Article;
  setArticle: (a: Article) => void;
  categories: Category[];
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const set = (patch: Partial<Article>) => setArticle({ ...article, ...patch });
  const input = "mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-[15px]";

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold">Edit article</h2>
        <button onClick={onCancel} className="text-sm font-bold text-navy/60">← Back to list</button>
      </div>
      <label className="block font-heading text-sm font-bold">Title<input value={article.title} onChange={(e) => set({ title: e.target.value })} className={input} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">Slug<input value={article.slug} onChange={(e) => set({ slug: e.target.value })} className={input} placeholder="auto-from-title" /></label>
        <label className="block font-heading text-sm font-bold">Category
          <select value={article.category} onChange={(e) => set({ category: e.target.value })} className={input}>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
      </div>
      <label className="block font-heading text-sm font-bold">Excerpt<textarea value={article.excerpt} onChange={(e) => set({ excerpt: e.target.value })} rows={2} className={input} /></label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block font-heading text-sm font-bold">Status
          <select value={article.status} onChange={(e) => set({ status: e.target.value as Article["status"] })} className={input}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label className="block font-heading text-sm font-bold">Read minutes<input type="number" min={1} max={60} value={article.readMinutes} onChange={(e) => set({ readMinutes: Number(e.target.value) })} className={input} /></label>
        <label className="flex items-end gap-2 pb-3 font-heading text-sm font-bold"><input type="checkbox" checked={!!article.featured} onChange={(e) => set({ featured: e.target.checked })} className="h-5 w-5" /> Featured on homepage</label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">Tags (comma-separated)<input value={article.tags.join(", ")} onChange={(e) => set({ tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} className={input} /></label>
        <label className="block font-heading text-sm font-bold">Cover image URL
          <input value={article.coverImage || ""} onChange={(e) => set({ coverImage: e.target.value })} className={input} placeholder="/covers/… or /uploads/… or https://…" />
          {article.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.coverImage} alt="Cover preview" className="mt-2 aspect-[16/9] w-full max-w-xs rounded-xl border border-navy/10 object-cover" loading="lazy" />
          ) : null}
        </label>
      </div>
      <label className="block font-heading text-sm font-bold">Educational video embed URL (YouTube watch/embed or mp4)<input value={article.videoUrl || ""} onChange={(e) => set({ videoUrl: e.target.value })} className={input} placeholder="https://www.youtube.com/watch?v=…" /></label>
      <label className="block font-heading text-sm font-bold">Video credit (creator/channel shown under the embed)<input value={article.videoCredit || ""} onChange={(e) => set({ videoCredit: e.target.value })} className={input} placeholder="e.g. Osmosis from Elsevier" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block font-heading text-sm font-bold">SEO title<input value={article.seoTitle || ""} onChange={(e) => set({ seoTitle: e.target.value })} className={input} /></label>
        <label className="block font-heading text-sm font-bold">SEO description<input value={article.seoDescription || ""} onChange={(e) => set({ seoDescription: e.target.value })} className={input} /></label>
      </div>
      <label className="block font-heading text-sm font-bold">References (one per line)<textarea value={(article.references || []).join("\n")} onChange={(e) => set({ references: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} rows={3} className={input} /></label>
      <label className="block font-heading text-sm font-bold">
        Body — use blank lines between paragraphs, <code>## Heading</code> for sections, <code>- item</code> for bullets
        <textarea value={article.body} onChange={(e) => set({ body: e.target.value })} rows={14} className={`${input} font-body`} />
      </label>
      <div className="flex gap-2">
        <button onClick={onSave} disabled={saving} className="rounded-full bg-teal px-8 py-3.5 font-heading text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving…" : "Save article"}</button>
        <button onClick={onCancel} className="rounded-full border border-navy/15 px-8 py-3.5 font-heading text-sm font-bold">Cancel</button>
      </div>
    </div>
  );
}

function CategoriesTab({ db, save }: { db: DbShape; save: (d: DbShape) => void }) {
  const [cats, setCats] = useState<Category[]>(db.categories);
  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Categories</h2>
      <ul className="mt-4 space-y-3">
        {cats.map((c, i) => (
          <li key={c.slug} className="grid gap-2 rounded-2xl bg-mist p-4 sm:grid-cols-[180px_1fr_1fr_auto]">
            <input value={c.slug} onChange={(e) => { const n = [...cats]; n[i] = { ...c, slug: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="slug" />
            <input value={c.name} onChange={(e) => { const n = [...cats]; n[i] = { ...c, name: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Name" />
            <input value={c.description} onChange={(e) => { const n = [...cats]; n[i] = { ...c, description: e.target.value }; setCats(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Description" />
            <button onClick={() => setCats(cats.filter((_, j) => j !== i))} className="text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setCats([...cats, { slug: "", name: "", description: "" }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, categories: cats.filter((c) => c.slug && c.name) })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save categories</button>
      </div>
    </div>
  );
}

function PublicationsTab({ db, save }: { db: DbShape; save: (d: DbShape) => void }) {
  const [pubs, setPubs] = useState<Publication[]>(db.publications);
  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Publications</h2>
      <p className="text-sm text-navy/60">Only mark “verified” when a DOI or journal record has been checked.</p>
      <ul className="mt-4 space-y-3">
        {pubs.map((p, i) => (
          <li key={p.id} className="grid gap-2 rounded-2xl bg-mist p-4">
            <input value={p.title} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, title: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm font-bold" placeholder="Title" />
            <div className="grid gap-2 sm:grid-cols-2">
              <input value={p.authors} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, authors: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Authors" />
              <input value={p.venue} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, venue: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Venue / journal" />
            </div>
            <div className="grid gap-2 sm:grid-cols-4">
              <input value={p.year} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, year: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="Year" />
              <select value={p.type} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, type: e.target.value as Publication["type"] }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm">
                <option value="journal">journal</option>
                <option value="conference">conference</option>
                <option value="preprint">preprint</option>
                <option value="book-chapter">book-chapter</option>
                <option value="other">other</option>
              </select>
              <input value={p.link || ""} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, link: e.target.value }; setPubs(n); }} className="rounded-xl border border-navy/15 px-3 py-2 text-sm" placeholder="DOI / link" />
              <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={p.verified} onChange={(e) => { const n = [...pubs]; n[i] = { ...p, verified: e.target.checked }; setPubs(n); }} className="h-4 w-4" /> Verified</label>
            </div>
            <button onClick={() => setPubs(pubs.filter((_, j) => j !== i))} className="self-start text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setPubs([...pubs, { id: `pub-${Date.now()}`, title: "", venue: "", year: new Date().getFullYear().toString(), authors: "", type: "journal", verified: false }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, publications: pubs })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save publications</button>
      </div>
    </div>
  );
}

function BooksTab({ db, save }: { db: DbShape; save: (d: DbShape) => void }) {
  const [books, setBooks] = useState<Book[]>(db.books || []);
  const input = "rounded-xl border border-navy/15 px-3 py-2 text-sm w-full";
  return (
    <div>
      <h2 className="font-heading text-xl font-bold">Authored books</h2>
      <p className="text-sm text-navy/60">Your own books only. List a title as published only once confirmed (ISBN / publisher record).</p>
      <ul className="mt-4 space-y-3">
        {books.map((b, i) => (
          <li key={b.id} className="grid gap-2 rounded-2xl bg-mist p-4">
            <input value={b.title} onChange={(e) => { const n = [...books]; n[i] = { ...b, title: e.target.value }; setBooks(n); }} className={`${input} font-bold`} placeholder="Book title" />
            <input value={b.subtitle || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, subtitle: e.target.value }; setBooks(n); }} className={input} placeholder="Subtitle (optional)" />
            <textarea value={b.description} onChange={(e) => { const n = [...books]; n[i] = { ...b, description: e.target.value }; setBooks(n); }} rows={3} className={input} placeholder="Description" />
            <div className="grid gap-2 sm:grid-cols-4">
              <select value={b.status} onChange={(e) => { const n = [...books]; n[i] = { ...b, status: e.target.value as Book["status"] }; setBooks(n); }} className={input}>
                <option value="forthcoming">forthcoming</option>
                <option value="published">published</option>
              </select>
              <input value={b.year} onChange={(e) => { const n = [...books]; n[i] = { ...b, year: e.target.value }; setBooks(n); }} className={input} placeholder="Year" />
              <input value={b.isbn || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, isbn: e.target.value }; setBooks(n); }} className={input} placeholder="ISBN" />
              <input value={b.coverImage || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, coverImage: e.target.value }; setBooks(n); }} className={input} placeholder="Cover image URL (/books/… or /uploads/…)" />
            </div>
            {b.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.coverImage} alt={`Cover preview — ${b.title}`} className="aspect-[2/3] w-24 rounded-xl border border-navy/10 object-cover" loading="lazy" />
            ) : null}
            <div className="grid gap-2 sm:grid-cols-3">
              <label className="text-xs font-bold">Softcopy KSh
                <input type="number" min={0} value={b.softPrice ?? 499} onChange={(e) => { const n = [...books]; n[i] = { ...b, softPrice: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
              <label className="text-xs font-bold">Hardcopy KSh
                <input type="number" min={0} value={b.hardPrice ?? 999} onChange={(e) => { const n = [...books]; n[i] = { ...b, hardPrice: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
              <label className="text-xs font-bold">Delivery KSh
                <input type="number" min={0} value={b.deliveryFee ?? 300} onChange={(e) => { const n = [...books]; n[i] = { ...b, deliveryFee: Number(e.target.value) }; setBooks(n); }} className={`${input} mt-1`} />
              </label>
            </div>
            <input value={b.link || ""} onChange={(e) => { const n = [...books]; n[i] = { ...b, link: e.target.value }; setBooks(n); }} className={input} placeholder="Publisher / retailer link" />
            <button onClick={() => setBooks(books.filter((_, j) => j !== i))} className="self-start text-xs font-bold text-red-700">Remove</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setBooks([...books, { id: `book-${Date.now()}`, title: "", description: "", status: "forthcoming", year: "" }])} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-bold">+ Add</button>
        <button onClick={() => save({ ...db, books: books.filter((b) => b.title.trim()) })} className="rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-white">Save books</button>
      </div>
    </div>
  );
}

function BiographyTab({ db, save }: { db: DbShape; save: (d: DbShape) => void }) {  const [bio, setBio] = useState<Biography>(db.biography);
  const input = "mt-1 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-[15px]";
  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-xl font-bold">Professional biography</h2>
      <label className="block text-sm font-bold">Full name<input value={bio.fullName} onChange={(e) => setBio({ ...bio, fullName: e.target.value })} className={input} /></label>
      <label className="block text-sm font-bold">Tagline<input value={bio.tagline} onChange={(e) => setBio({ ...bio, tagline: e.target.value })} className={input} /></label>
      <label className="block text-sm font-bold">Intro<textarea value={bio.intro} onChange={(e) => setBio({ ...bio, intro: e.target.value })} rows={2} className={input} /></label>
      <label className="block text-sm font-bold">Long bio (one paragraph per line)<textarea value={bio.bioLong.join("\n\n")} onChange={(e) => setBio({ ...bio, bioLong: e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean) })} rows={6} className={input} /></label>
      <label className="block text-sm font-bold">Research interests (one per line)<textarea value={bio.researchInterests.join("\n")} onChange={(e) => setBio({ ...bio, researchInterests: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} rows={4} className={input} /></label>
      <button onClick={() => save({ ...db, biography: bio })} className="justify-self-start rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white">Save biography</button>
    </div>
  );
}

function SeoTab({ db, save }: { db: DbShape; save: (d: DbShape) => void }) {
  const [meta, setMeta] = useState<SiteMeta>(db.siteMeta);
  const input = "mt-1 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-[15px]";
  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-xl font-bold">SEO & site metadata</h2>
      <label className="block text-sm font-bold">Site name<input value={meta.siteName} onChange={(e) => setMeta({ ...meta, siteName: e.target.value })} className={input} /></label>
      <label className="block text-sm font-bold">Tagline<input value={meta.tagline} onChange={(e) => setMeta({ ...meta, tagline: e.target.value })} className={input} /></label>
      <label className="block text-sm font-bold">Default description<textarea value={meta.description} onChange={(e) => setMeta({ ...meta, description: e.target.value })} rows={3} className={input} /></label>
      <label className="block text-sm font-bold">Canonical URL<input value={meta.url} onChange={(e) => setMeta({ ...meta, url: e.target.value })} className={input} /></label>
      <button onClick={() => save({ ...db, siteMeta: meta })} className="justify-self-start rounded-full bg-teal px-8 py-3 font-heading text-sm font-bold text-white">Save SEO</button>
    </div>
  );
}

function MediaTab() {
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
      <h2 className="font-heading text-xl font-bold">Image uploads</h2>
      <p className="text-sm text-navy/60">PNG, JPEG, WEBP, GIF, SVG · max 5MB · stored in <code>/public/uploads</code>. Paste the URL into an article’s cover image.</p>
      <form onSubmit={upload} className="mt-4 flex flex-wrap gap-3">
        <input type="file" name="file" accept="image/*" required className="rounded-2xl border border-navy/15 bg-mist px-4 py-3 text-sm" />
        <button disabled={busy} className="rounded-full bg-teal px-6 py-3 text-sm font-bold text-white disabled:opacity-50">{busy ? "Uploading…" : "Upload"}</button>
      </form>
      {err && <p className="mt-3 text-sm text-red-700">{err}</p>}
      {url && (
        <p className="mt-3 rounded-2xl bg-teal-50 border border-teal-100 p-4 text-sm">
          Uploaded: <code className="font-bold">{url}</code>
        </p>
      )}
    </div>
  );
}
