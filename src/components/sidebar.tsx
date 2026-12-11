import Image from "next/image";
import Link from "next/link";
import type { Article, Book } from "@/lib/types";

const COVER_DIMS: Record<string, { w: number; h: number }> = {
  "/guide/display.jpeg": { w: 1024, h: 1536 },
  "/guide/cover.jpeg": { w: 1024, h: 1536 },
  "/books/night.png": { w: 1051, h: 1496 },
  "/books/healthy-living.png": { w: 1024, h: 1535 },
  "/books/ai-powered.png": { w: 1054, h: 1492 },
  "/books/prevention.png": { w: 1024, h: 1535 },
  "/books/dont-wait.png": { w: 718, h: 1024 },
};

export function RelatedReading({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card" aria-label="Related reading">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Related reading</p>
      <ul className="mt-4 space-y-4">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`} className="group block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-navy/50">
                {a.category.replace(/-/g, " ")} · {a.readMinutes} min
              </span>
              <span className="mt-0.5 block font-heading text-[15px] font-bold leading-snug text-navy group-hover:text-teal-600">
                {a.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/blog" className="mt-4 inline-block text-sm font-bold text-teal underline">
        Browse all articles →
      </Link>
    </section>
  );
}

export function BookshelfMini({ books }: { books: Book[] }) {
  const list = books.filter((b) => b.status === "published").slice(0, 3);
  if (list.length === 0) return null;
  return (
    <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card" aria-label="From the bookshelf">
      <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
        <span className="h-px w-4 bg-gold/70" aria-hidden /> From the bookshelf
      </p>
      <ul className="mt-4 space-y-4">
        {list.map((b) => (
          <li key={b.id}>
            <Link href={`/books/${b.id}`} className="group flex gap-3">
              {b.coverImage ? (
                <span className="block w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-navy/10">
                  <Image
                    src={b.coverImage}
                    alt=""
                    width={COVER_DIMS[b.coverImage]?.w || 400}
                    height={COVER_DIMS[b.coverImage]?.h || 600}
                    className="aspect-[2/3] w-full object-cover object-top"
                    loading="lazy"
                  />
                </span>
              ) : null}
              <span>
                <span className="block font-heading text-sm font-bold leading-snug text-navy group-hover:text-teal-600">
                  {b.title}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-navy/55">
                  KSh {(b.softPrice ?? 499).toLocaleString()} soft · KSh {(b.hardPrice ?? 999).toLocaleString()} hard
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/books" className="mt-4 inline-block rounded-full bg-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-700">
        View the full shelf →
      </Link>
    </section>
  );
}

export function ConsultMini() {
  return (
    <section className="rounded-3xl bg-navy-900 p-6 text-white border border-gold/30" aria-label="Book a consultation">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">One-to-one</p>
      <p className="mt-2 font-heading text-lg font-bold leading-snug">Questions about your kidney health?</p>
      <p className="mt-2 text-sm leading-6 text-white/70">
        Book an educational consultation — clarity on labs, pressure, sugar and next questions for your doctor.
      </p>
      <div className="mt-4 grid gap-2">
        <Link href="/consult" className="rounded-full bg-gold px-5 py-2.5 text-center text-sm font-bold text-navy hover:bg-gold-200">
          Book a Consult
        </Link>
        <a
          href="https://wa.me/254729396174?text=Hello%20ED%20Kimemia%2C%20I%27d%20like%20to%20make%20an%20enquiry."
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/25 px-5 py-2.5 text-center text-sm font-bold text-white hover:bg-white hover:text-navy"
        >
          WhatsApp 0729 396 174
        </a>
      </div>
    </section>
  );
}
