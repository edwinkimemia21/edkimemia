import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { BookshelfMini, ConsultMini } from "@/components/sidebar";
import { GuideBanner, GuideInlineCard } from "@/components/guide/GuidePromo";
import { getPublishedArticles } from "@/lib/content";
import { readDb } from "@/lib/store";
import BlogBrowser from "./browser";

export const metadata: Metadata = {
  title: "Blog",
  description: "Searchable educational library on kidney health, nephrology, hypertension and diabetes by ED Kimemia.",
};

export default async function BlogPage() {
  const articles = await getPublishedArticles();
  const db = await readDb();

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Blog · Library"
        title="Educational library"
        description="Searchable, categorised, evidence-based reading. Educational content only — not medical advice."
        crumbs={[{ label: "Blog" }]}
      />
      <Container className="pt-12 md:pt-14">
        <BlogBrowser articles={articles} categories={db.categories} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">New here?</p>
            <h2 className="mt-2 font-heading text-xl font-bold">Start with these three</h2>
            <ul className="mt-4 space-y-3">
              {articles.slice(0, 3).map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="group block rounded-2xl bg-mist p-4 hover:bg-teal-50">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      {a.category.replace(/-/g, " ")} · {a.readMinutes} min
                    </span>
                    <span className="mt-1 block font-heading text-[15px] font-bold leading-snug text-navy group-hover:text-teal-600">
                      {a.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card" aria-label="Browse by topic">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Browse by topic</p>
              <ul className="mt-4 space-y-2">
                {db.categories.map((c) => {
                  const n = articles.filter((a) => a.category === c.slug).length;
                  return (
                    <li key={c.slug}>
                      <Link href={`/blog#${c.slug}`} className="flex items-center justify-between rounded-xl bg-mist px-4 py-2.5 text-sm font-bold text-navy hover:bg-teal-50">
                        {c.name}
                        <span className="rounded-full bg-white border border-navy/10 px-2.5 py-0.5 text-xs text-navy/60">{n}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
            <GuideInlineCard />
            <BookshelfMini books={db.books || []} />
            <ConsultMini />
          </aside>
        </div>
      </Container>
      <div className="mt-14">
        <GuideBanner heading="Reading about kidneys? Own the complete Kidney Health Education Guide." />
      </div>
    </div>
  );
}
