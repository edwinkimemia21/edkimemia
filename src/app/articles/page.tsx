import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { BookshelfMini, ConsultMini } from "@/components/sidebar";
import { getPublishedArticles } from "@/lib/content";
import { readDb } from "@/lib/store";
import ArticlesBrowser from "./browser";

export const metadata: Metadata = {
  title: "Articles",
  description: "Searchable educational library on kidney health, nephrology, hypertension and diabetes by ED Kimemia.",
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();
  const db = await readDb();

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Articles · Library"
        title="Educational library"
        description="Searchable, categorised, evidence-based reading. Educational content only — not medical advice."
        crumbs={[{ label: "Blog" }, { label: "Articles" }]}
      />
      <Container className="pt-12 md:pt-14">
        <ArticlesBrowser articles={articles} categories={db.categories} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <h2 className="font-heading text-xl font-bold">All articles</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card" aria-label="Browse by topic">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Browse by topic</p>
              <ul className="mt-4 space-y-2">
                {db.categories.map((c) => {
                  const n = articles.filter((a) => a.category === c.slug).length;
                  return (
                    <li key={c.slug}>
                      <Link href={`/articles#${c.slug}`} className="flex items-center justify-between rounded-xl bg-mist px-4 py-2.5 text-sm font-bold text-navy hover:bg-teal-50">
                        {c.name}
                        <span className="rounded-full bg-white border border-navy/10 px-2.5 py-0.5 text-xs text-navy/60">{n}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
            <BookshelfMini books={db.books || []} />
            <ConsultMini />
          </aside>
        </div>
      </Container>
    </div>
  );
}
