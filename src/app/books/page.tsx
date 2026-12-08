import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { readDb } from "@/lib/store";
import BuyBook from "./buy";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Authored books by Edwin Kimemia (ED Kimemia) — buy softcopy KSh 499 or hardcopy KSh 999 + delivery via M-Pesa. The Night Resident, Healthy Living Simplified, The AI-Powered African, The Prevention Blueprint, Don't Wait Until You're Sick.",
};

const COVER_DIMS: Record<string, { w: number; h: number }> = {
  "/books/night.png": { w: 1051, h: 1496 },
  "/books/healthy-living.png": { w: 1024, h: 1535 },
  "/books/ai-powered.png": { w: 1054, h: 1492 },
  "/books/prevention.png": { w: 1024, h: 1535 },
  "/books/dont-wait.png": { w: 718, h: 1024 },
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
        eyebrow="Books · By the author"
        title="Books by ED Kimemia"
        description="Longer-form writing on health, medicine and African opportunity — published under the name Edwin Kimemia. Softcopy KSh 499 · Hardcopy KSh 999 + KSh 300 delivery — pay securely with M-Pesa."
        crumbs={[{ label: "Books" }]}
      />
      <Container className="pt-12 md:pt-14">

        <figure className="mt-10 overflow-hidden rounded-3xl border border-gold/30 shadow-card">
          <Image
            src="/shelf.jpg"
            alt="Bookshelf displaying the five authored books by Edwin Kimemia"
            width={1536}
            height={1024}
            className="w-full object-cover"
            priority={false}
          />
          <figcaption className="bg-white px-6 py-4 text-sm text-navy/60">
            The shelf so far — five authored titles spanning medical thriller, wellness, prevention and AI-era
            opportunity.
          </figcaption>
        </figure>

        {/* Published */}
        <section className="mt-12">
          <div className="rounded-3xl border border-gold/40 bg-gold-100/40 p-7">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">How buying works</p>
            <ol className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                ["1", "Choose your format", "Softcopy KSh 499 for instant digital delivery, or hardcopy KSh 999 + KSh 300 delivery."],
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
          <SectionHeading eyebrow="Published" title="Available now" description="Choose softcopy or hardcopy — checkout with M-Pesa STK push." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {published.map((b) => (
              <article key={b.id} className="card-hover flex flex-col rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
                {b.coverImage ? (
                  <div className="overflow-hidden rounded-2xl ring-1 ring-navy/10">
                    <Image
                      src={b.coverImage}
                      alt={`Cover of ${b.title} by Edwin Kimemia`}
                      width={COVER_DIMS[b.coverImage]?.w || 800}
                      height={COVER_DIMS[b.coverImage]?.h || 1200}
                      className="aspect-[2/3] w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div className="mt-4 h-1 w-10 rounded-full bg-gold" aria-hidden />
                {b.subtitle ? (
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-600">{b.subtitle}</p>
                ) : null}
                <h2 className="mt-1.5 font-heading text-2xl font-bold leading-tight">{b.title}</h2>
                <p className="mt-2.5 text-[15px] leading-7 text-navy/70">{b.description}</p>
                <p className="mt-2 text-xs font-semibold text-navy/50">
                  By Edwin Kimemia{yearLabel(b.year)}
                  {b.isbn ? ` · ISBN ${b.isbn}` : ""}
                </p>
                <BuyBook
                  book={{
                    id: b.id,
                    title: b.title,
                    softPrice: b.softPrice ?? 499,
                    hardPrice: b.hardPrice ?? 999,
                    deliveryFee: b.deliveryFee ?? 300,
                  }}
                />
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-navy/60">
            Prefer to order manually?{" "}
            <a
              href={`https://wa.me/254729396174?text=${encodeURIComponent("Hello, I'd like to order a book.")}`}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-teal underline"
            >
              WhatsApp 0729 396 174 →
            </a>{" "}
            · Prefer free reading? <Link href="/articles" className="font-bold text-teal underline">Browse articles →</Link>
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
          <p className="mt-3 text-xs text-navy/50">
            <Link href="/admin" className="underline hover:text-teal">Manage books in admin →</Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
