import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { readDb } from "@/lib/store";
import { dimsFor } from "@/lib/books";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Authored books by Edwin Kimemia (ED Kimemia) — buy softcopy KSh 499 or hardcopy KSh 999 + delivery via M-Pesa. The Night Resident, Healthy Living Simplified, The AI-Powered African, The Prevention Blueprint, Don't Wait Until You're Sick.",
};

function yearLabel(year: string): string {
  return year && year !== "—" ? ` · ${year}` : "";
}

export default async function BooksPage() {
  const db = await readDb();
  const books = db.books || [];
  const published = books.filter((b) => b.status === "published");
  const forthcoming = books.filter((b) => b.status !== "published");

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        bg="/shelf.jpg"
        eyebrow="Books · By the author"
        title="Books by ED Kimemia"
        description="Longer-form writing on health, medicine and African opportunity — published under the name Edwin Kimemia. Softcopy KSh 499 · Hardcopy KSh 999 + KSh 300 delivery — pay securely with M-Pesa."
        crumbs={[{ label: "Books" }]}
      />
      <Container className="pt-12 md:pt-14">

        {/* Published */}
        <section>
          <div className="rounded-3xl border border-gold/40 bg-gold-100/40 p-7">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">How buying works</p>
            <ol className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                ["1", "Pick your book", "Open any title for the full description, formats and checkout on its own page."],
                ["2", "Pay with M-Pesa", "Enter your Safaricom number, approve the STK prompt on your phone with your PIN."],
                ["3", "Receive & confirm", "Softcopy is sent to you; hardcopy ships to your location. Confirm on WhatsApp anytime."],
              ].map(([n, t, d]) => (
                <li key={t} className="rounded-2xl bg-white p-5 shadow-card">
                  <span className="font-heading text-xl font-bold text-gold-600">{n}</span>
                  <p className="mt-1 font-heading font-bold text-navy">{t}</p>
                  <p className="mt-1 text-sm leading-6 text-navy/65">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10">
          <SectionHeading eyebrow="The shelf" title="Available now" description="Tap any book for details, WhatsApp ordering and M-Pesa checkout on its own page." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {published.map((b) => {
              const d = dimsFor(b.coverImage);
              const wa = `https://wa.me/254729396174?text=${encodeURIComponent(`Hello Edwin Kimemia, I'd like to order "${b.title}". My preferred format is: softcopy / hardcopy. My name is ___.`)}`;
              return (
                <article key={b.id} className="card-hover flex flex-col rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
                  <Link href={`/books/${b.id}`} className="block overflow-hidden rounded-2xl ring-1 ring-navy/10" aria-label={`View ${b.title}`}>
                    {b.coverImage ? (
                      <Image
                        src={b.coverImage}
                        alt={`Cover of ${b.title} by Edwin Kimemia`}
                        width={d.w}
                        height={d.h}
                        className="aspect-[2/3] w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : null}
                  </Link>
                  <div className="mt-4 h-1 w-10 rounded-full bg-gold" aria-hidden />
                  {b.subtitle ? (
                    <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-600">{b.subtitle}</p>
                  ) : null}
                  <Link href={`/books/${b.id}`} className="mt-1.5 font-heading text-2xl font-bold leading-tight hover:text-teal-600">
                    {b.title}
                  </Link>
                  <p className="mt-2.5 line-clamp-3 text-[15px] leading-7 text-navy/70">{b.description}</p>
                  <p className="mt-2 text-xs font-semibold text-navy/50">
                    By Edwin Kimemia{yearLabel(b.year)}
                    {b.isbn ? ` · ISBN ${b.isbn}` : ""}
                  </p>
                  <p className="mt-3 text-sm font-bold text-navy">
                    KSh {(b.softPrice ?? 499).toLocaleString()} <span className="font-medium text-navy/50">soft</span>
                    <span className="mx-1.5 text-navy/25">·</span>
                    KSh {(b.hardPrice ?? 999).toLocaleString()} <span className="font-medium text-navy/50">hard</span>
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link
                      href={`/books/${b.id}`}
                      className="inline-flex items-center justify-center rounded-full bg-navy px-4 py-3 font-heading text-sm font-bold text-white hover:bg-navy-700"
                    >
                      View & Buy →
                    </Link>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-4 py-3 font-heading text-sm font-bold text-white hover:brightness-110"
                    >
                      WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-navy/60">
            Prefer free reading? <Link href="/articles" className="font-bold text-teal underline">Browse articles →</Link>
          </p>
          </div>
        </section>

        {/* Forthcoming */}
        {forthcoming.length > 0 && (
          <section className="mt-14">
            <SectionHeading eyebrow="In progress" title="Forthcoming titles" description="Announced here once confirmed." />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {forthcoming.map((b) => (
                <article key={b.id} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
                  <div className="h-1 w-10 rounded-full bg-gold" aria-hidden />
                  <h2 className="mt-4 font-heading text-xl font-bold">{b.title}</h2>
                  <p className="mt-2 text-[15px] leading-7 text-navy/70">{b.description}</p>
                  <p className="mt-3 text-xs font-semibold text-navy/50">Forthcoming{yearLabel(b.year)}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Disclaimer />
        </div>
      </Container>
    </div>
  );
}
