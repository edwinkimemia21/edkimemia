import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Disclaimer } from "@/components/ui";
import { readDb } from "@/lib/store";
import { dimsFor } from "@/lib/books";
import BuyBook from "../buy";

export const revalidate = 3600;

function yearLabel(year: string): string {
  return year && year !== "—" ? ` · ${year}` : "";
}

export async function generateStaticParams() {
  const db = await readDb();
  return (db.books || []).map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const db = await readDb();
  const book = (db.books || []).find((b) => b.id === params.id);
  if (!book) return { title: "Book not found" };
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
  return {
    title: `${book.title} — buy softcopy & hardcopy via M-Pesa`,
    description: `${book.description} Softcopy KSh ${book.softPrice ?? 499} · Hardcopy KSh ${book.hardPrice ?? 999}.`,
    openGraph: {
      type: "website",
      title: book.title,
      description: book.description,
      url: `${SITE_URL}/books/${book.id}`,
      images: book.coverImage ? [{ url: book.coverImage, alt: `Cover of ${book.title}` }] : [{ url: "/shelf.jpg", alt: "Books by ED Kimemia" }],
    },
    twitter: {
      card: "summary_large_image",
      title: book.title,
      description: book.description,
      images: book.coverImage ? [book.coverImage] : ["/shelf.jpg"],
    },
  };
}

export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const db = await readDb();
  const books = db.books || [];
  const book = books.find((b) => b.id === params.id);
  if (!book) notFound();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
  const canonical = `${SITE_URL}/books/${book.id}`;
  const dims = dimsFor(book.coverImage);
  const related = books.filter((b) => b.id !== book.id && b.status === "published").slice(0, 3);
  const waOrder = `https://wa.me/254729396174?text=${encodeURIComponent(
    `Hello Edwin Kimemia, I'd like to order "${book.title}" (${book.subtitle || "book"}). My preferred format is: softcopy / hardcopy. My name is ___.`
  )}`;

  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: "Edwin Kimemia", url: `${SITE_URL}/about` },
    description: book.description,
    url: canonical,
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.coverImage ? { image: `${SITE_URL}${book.coverImage}` } : {}),
    offers: [
      {
        "@type": "Offer",
        name: "Softcopy (digital)",
        price: book.softPrice ?? 499,
        priceCurrency: "KES",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Hardcopy (print + delivery)",
        price: (book.hardPrice ?? 999) + (book.deliveryFee ?? 300),
        priceCurrency: "KES",
        availability: "https://schema.org/InStock",
      },
    ],
  };

  return (
    <div className="pb-16 md:pb-20">
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0" aria-hidden>
          {book.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={book.coverImage} alt="" className="h-full w-full object-cover opacity-25" loading="eager" />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-900/88 to-teal-800/85" />
        </div>
        <Container className="relative py-12 md:py-16">
          <nav className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold" aria-label="Breadcrumb">
            <Link href="/" className="text-white/60 hover:text-gold-200">Home</Link>
            <span aria-hidden className="text-gold/70">/</span>
            <Link href="/books" className="text-white/60 hover:text-gold-200">Books</Link>
            <span aria-hidden className="text-gold/70">/</span>
            <span className="text-gold-200">{book.title}</span>
          </nav>
          {book.subtitle ? (
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-200">{book.subtitle}</p>
          ) : null}
          <h1 className="mt-2 max-w-3xl font-heading text-4xl md:text-5xl font-bold tracking-tight">{book.title}</h1>
          <p className="mt-3 text-white/70">By Edwin Kimemia{yearLabel(book.year)}{book.isbn ? ` · ISBN ${book.isbn}` : ""}</p>
        </Container>
        <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />

      <Container className="pt-12 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            {book.coverImage ? (
              <div className="overflow-hidden rounded-3xl shadow-card ring-2 ring-gold/50">
                <Image
                  src={book.coverImage}
                  alt={`Cover of ${book.title} by Edwin Kimemia`}
                  width={dims.w}
                  height={dims.h}
                  className="aspect-[2/3] w-full object-cover object-top"
                  priority
                />
              </div>
            ) : null}
            <div className="mt-4 grid gap-2">
              <a
                href={waOrder}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                Order “{book.title}” on WhatsApp
              </a>
              <Link
                href="/books"
                className="inline-flex items-center justify-center rounded-full border border-navy/15 bg-white px-6 py-3 font-heading text-sm font-bold text-navy hover:border-teal"
              >
                ← Back to the shelf
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-lg leading-8 text-navy/80">{book.description}</p>

            {/* Formats */}
            {(book.deliveryFee ?? 300) === 0 ? (
              <div className="mt-8 rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Digital PDF</p>
                <p className="mt-2 font-heading text-3xl font-bold">KSh {(book.softPrice ?? 1499).toLocaleString()}</p>
                <p className="mt-2 text-sm leading-6 text-navy/65">One-time payment · Instant delivery · Read on phone, tablet and computer.</p>
              </div>
            ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Softcopy</p>
                <p className="mt-2 font-heading text-3xl font-bold">KSh {(book.softPrice ?? 499).toLocaleString()}</p>
                <p className="mt-2 text-sm leading-6 text-navy/65">Digital delivery straight to your phone. Read anywhere, anytime.</p>
              </div>
              <div className="rounded-3xl border border-gold/40 bg-gold-100/40 p-6 shadow-card">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Hardcopy</p>
                <p className="mt-2 font-heading text-3xl font-bold">KSh {((book.hardPrice ?? 999) + (book.deliveryFee ?? 300)).toLocaleString()}</p>
                <p className="mt-2 text-sm leading-6 text-navy/65">
                  KSh {(book.hardPrice ?? 999).toLocaleString()} + KSh {(book.deliveryFee ?? 300).toLocaleString()} delivery within Kenya.
                </p>
              </div>
            </div>
            )}

            {/* On-page checkout */}
            <div className="mt-8" id="checkout">
              <BuyBook
                inline
                book={{
                  id: book.id,
                  title: book.title,
                  softPrice: book.softPrice ?? 499,
                  hardPrice: book.hardPrice ?? 999,
                  deliveryFee: book.deliveryFee ?? 300,
                }}
              />
            </div>

            {/* Manual order */}
            <div className="mt-6 rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
              <p className="font-heading font-bold">Prefer to order manually?</p>
              <p className="mt-1 text-sm leading-6 text-navy/65">
                Message the title and your preferred format on WhatsApp and pay on confirmation.
              </p>
              <a
                href={waOrder}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block rounded-full bg-[#25D366] px-6 py-3 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                WhatsApp 0729 396 174
              </a>
            </div>

            <div className="mt-8">
              <Disclaimer />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-heading text-2xl font-bold">More from the shelf</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((b) => {
                const d = dimsFor(b.coverImage);
                return (
                  <Link key={b.id} href={`/books/${b.id}`} className="card-hover rounded-3xl border border-gold/40 bg-white p-5 shadow-card block">
                    {b.coverImage ? (
                      <span className="block overflow-hidden rounded-2xl ring-1 ring-navy/10">
                        <Image src={b.coverImage} alt={`Cover of ${b.title}`} width={d.w} height={d.h} className="aspect-[2/3] w-full object-cover object-top" loading="lazy" />
                      </span>
                    ) : null}
                    <span className="mt-4 block font-heading text-lg font-bold leading-snug">{b.title}</span>
                    <span className="mt-1 block text-sm font-bold text-navy">
                      KSh {(b.softPrice ?? 499).toLocaleString()} <span className="font-medium text-navy/50">soft</span>
                    </span>
                    <span className="mt-2 inline-block text-sm font-bold text-teal">View & buy →</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
