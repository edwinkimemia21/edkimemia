import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Container, Disclaimer } from "@/components/ui";
import ShareButtons from "@/components/ShareButtons";
import { ArticleCard } from "@/components/cards";
import { RelatedReading, BookshelfMini, ConsultMini } from "@/components/sidebar";
import { GuideInlineCard, GuideArticlePromo } from "@/components/guide/GuidePromo";
import { getArticleBySlug, getPublishedArticles, articleJsonLd, MEDICAL_DISCLAIMER } from "@/lib/content";
import { readDb } from "@/lib/store";

export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return { title: "Article not found" };
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
  const url = `${SITE_URL}/blog/${article.slug}`;
  const ogImage = article.coverImage || "/og-cover.svg";
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.publishedAt || undefined,
      modifiedTime: article.updatedAt,
      tags: article.tags,
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [ogImage],
    },
  };
}

function Md({ text }: { text: string }) {
  // Full markdown rendering (headings, bold, lists, links, quotes, tables, images).
  // Raw HTML is not rendered — react-markdown escapes it by default, keeping posts safe.
  return (
    <ReactMarkdown
      components={{
        a: ({ href, children }) => (
          <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}>
            {children}
          </a>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

function VideoEmbed({ url, credit, title }: { url: string; credit?: string; title: string }) {
  return (
    <div className="my-8">
      <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-card bg-black">
        {isYouTubeEmbed(url) ? (
          <iframe
            src={toEmbedUrl(url)}
            title={`Related video for ${title}`}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video src={url} controls className="aspect-video w-full" />
        )}
      </div>
      <p className="mt-2 text-xs text-navy/50">
        Related video{credit ? ` by ${credit}` : ""}, embedded from YouTube for
        education — views expressed belong to the creator.
      </p>
    </div>
  );
}
function isYouTubeEmbed(url: string): boolean {
  return /youtube\.com\/embed|youtu\.be|youtube\.com\/watch/.test(url);
}

function toEmbedUrl(url: string): string {
  const watch = url.match(/[?&]v=([^&]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  const short = url.match(/youtu\.be\/([^?]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  return url;
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();
  const db = await readDb();
  const catName = db.categories.find((c) => c.slug === article.category)?.name || article.category;
  const more = (await getPublishedArticles()).filter((a) => a.slug !== article.slug);
  const related = [
    ...more.filter((a) => a.category === article.category),
    ...more.filter((a) => a.category !== article.category),
  ].slice(0, 3);
  const recent = more.slice(0, 3);
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
  const canonical = `${SITE_URL}/blog/${article.slug}`;

  return (
    <article className="py-14 md:py-20">
      <Container>
        <nav className="text-sm text-navy/55" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-teal">Home</Link> /{" "}
          <Link href="/blog" className="hover:text-teal">Blog</Link> /{" "}
          <span className="text-navy font-semibold">{article.title}</span>
        </nav>

        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700">
              {catName}
            </span>
            <span className="text-sm text-navy/50">
              {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""} · {article.readMinutes} min read
            </span>
          </div>
          <h1 className="mt-4 font-heading text-4xl md:text-5xl font-bold tracking-tight leading-tight">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-navy/70">{article.excerpt}</p>
          <div className="mt-5">
            <ShareButtons title={article.title} path={`/blog/${article.slug}`} />
          </div>
          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4 shadow-card">
            <Image
              src="/image.png"
              alt="Portrait of ED Kimemia"
              width={1254}
              height={1254}
              className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-gold/60"
            />
            <div className="text-sm">
              <p className="font-heading font-bold text-navy">
                Written by <Link href="/about" className="underline decoration-gold decoration-2 underline-offset-2">ED Kimemia</Link>
              </p>
              <p className="text-navy/60">
                Healthcare professional & nephrology educator · {article.tags.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article, canonical)) }}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
        {article.coverImage ? (
          <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-card bg-mist">
            <Image
              src={article.coverImage}
              alt={article.title}
              width={1200}
              height={675}
              className="aspect-[16/9] w-full object-cover"
              priority={false}
            />
          </div>
        ) : null}

        <div className="prose-med mt-10">
          {(() => {
            const blocks = article.body.split(/\n\s*\n/);
            const mid = Math.min(3, Math.max(2, Math.ceil(blocks.length / 3)));
            const head = blocks.slice(0, mid).join("\n\n");
            const tail = blocks.slice(mid).join("\n\n");
            return (
              <>
                <Md text={head} />
                {article.videoUrl ? (
                  <VideoEmbed url={article.videoUrl} credit={article.videoCredit} title={article.title} />
                ) : null}
                {tail ? <Md text={tail} /> : null}
              </>
            );
          })()}
        </div>

        {article.references && article.references.length > 0 && (
          <div className="mt-10 rounded-3xl border border-navy/10 bg-white p-7">
            <h2 className="font-heading text-lg font-bold">References & further reading</h2>
            <ol className="mt-3 list-decimal pl-6 space-y-2 text-sm leading-6 text-navy/70">
              {article.references.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8">
          <GuideArticlePromo />
        </div>

        <div className="mt-8">
          <ShareButtons title={article.title} path={`/blog/${article.slug}`} />
        </div>

        <div className="mt-8">
          <Disclaimer />
          <p className="sr-only">{MEDICAL_DISCLAIMER}</p>
        </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <GuideInlineCard />
            <RelatedReading articles={related} />
            <BookshelfMini books={db.books || []} />
            <ConsultMini />
          </aside>
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-2xl font-bold">Continue reading</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {recent.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
