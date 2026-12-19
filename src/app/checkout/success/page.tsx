import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import fs from "node:fs/promises";
import path from "node:path";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Clock,
  Download,
  Home,
  MessageCircle,
  Receipt,
  Truck,
} from "lucide-react";
import { Container, Disclaimer } from "@/components/ui";
import { getOrderById, type OrderRecord } from "@/lib/orders";
import { normalisePhone } from "@/lib/mpesa";
import { readDb } from "@/lib/store";
import type { Book } from "@/lib/types";
import PendingPoller from "./PendingPoller";
import SuccessTracker from "./SuccessTracker";

/**
 * Post-payment confirmation screen: /checkout/success?orderId=…&phone=…
 *
 * Both checkouts (guide + book pages) redirect here as soon as the status
 * endpoint reports "paid". The order is re-verified server-side against
 * the stored record and the phone must match the order — knowing an
 * orderId alone never reveals a download. Pending payments poll until
 * Daraja confirms (see PendingPoller); the download itself stays gated
 * by /api/books/download.
 */
export const dynamic = "force-dynamic";

/** Resolve + verify the order for this visit (orderId must match the phone it was paid from). */
async function resolveVerifiedOrder(searchParams: {
  orderId?: string;
  phone?: string;
}): Promise<{ verified: OrderRecord | null; book: Book | null }> {
  const orderId = String(searchParams.orderId || "");
  const phone = searchParams.phone ? normalisePhone(String(searchParams.phone)) : null;
  let order: OrderRecord | null = null;
  if (orderId && phone) {
    try {
      order = await getOrderById(orderId);
    } catch {
      order = null;
    }
  }
  // A wrong phone number gets the same result as a missing order — never
  // confirm that an order exists for somebody else's number.
  const verified = order && phone && order.phone === phone ? order : null;
  const book = verified ? await loadBook(verified.bookId) : null;
  return { verified, book };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { orderId?: string; phone?: string };
}): Promise<Metadata> {
  const { verified } = await resolveVerifiedOrder(searchParams);
  const title = !verified
    ? "Payment confirmation"
    : verified.status === "paid"
      ? "Payment successful"
      : verified.status === "failed"
        ? "Payment unsuccessful"
        : "Confirming your payment…";
  return {
    title,
    description: "Your M-Pesa payment confirmation and download details for your ED Kimemia book order.",
    robots: { index: false, follow: false },
  };
}

const GUIDE_ID = "kidney-health-education-guide";

function formatPhone(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (/^254[17]\d{8}$/.test(digits)) {
    return `0${digits.slice(3)}`.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
  }
  return phone;
}

function formatLabel(format: string): string {
  return format === "hard" ? "Hardcopy (print + delivery)" : "Digital PDF (softcopy)";
}

async function loadBook(bookId: string): Promise<Book | null> {
  try {
    const db = await readDb();
    return (db.books || []).find((b) => b.id === bookId) ?? null;
  } catch {
    return null;
  }
}

/** Is a downloadable file actually linked for this book (Postgres store or static pdfUrl)? */
async function isPdfAvailable(bookId: string, pdfUrl?: string): Promise<boolean> {
  try {
    const { hasDatabase, getBookFile } = await import("@/lib/postgres");
    if (hasDatabase()) {
      const stored = await getBookFile(bookId);
      if (stored) return true;
    }
  } catch {
    // fall through to the static-file check
  }
  if (pdfUrl && pdfUrl.startsWith("/")) {
    try {
      await fs.access(path.join(process.cwd(), "public", pdfUrl.split("?")[0].replace(/^\/+/, "")));
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string; phone?: string };
}) {
  const { verified, book } = await resolveVerifiedOrder(searchParams);

  if (!verified) {
    return (
      <div className="pb-16 md:pb-20">
        <Container className="max-w-3xl pt-10 md:pt-14">
          <section className="rounded-3xl border border-navy/10 bg-white p-8 text-center shadow-soft md:p-10" aria-labelledby="unverified-heading">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 ring-8 ring-amber-50">
              <CircleHelp className="h-10 w-10 text-amber-600" aria-hidden />
            </span>
            <h1 id="unverified-heading" className="mt-5 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
              We couldn&apos;t verify this payment
            </h1>
            <p className="mx-auto mt-3 max-w-xl leading-7 text-navy/70">
              This confirmation link needs the order reference <em>and</em> the phone number you paid with. If
              you have already paid, your order is safe — keep your M-Pesa SMS receipt and message us on
              WhatsApp with the number you paid from, and we&apos;ll sort it out right away.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={`https://wa.me/254729396174?text=${encodeURIComponent(
                  "Hello Edwin Kimemia, I have paid on edkimemia.co.ke but I cannot see my confirmation/download. Please help."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp 0729 396 174
              </a>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-7 py-3.5 font-heading text-sm font-bold text-navy hover:border-teal hover:text-teal-600"
              >
                <BookOpen className="h-4 w-4" aria-hidden /> Browse books
              </Link>
            </div>
          </section>
          <div className="mt-8">
            <Disclaimer />
          </div>
        </Container>
      </div>
    );
  }

  const title = book?.title || verified.bookTitle || "your book";
  const isGuide = verified.bookId === GUIDE_ID;
  const backHref = isGuide ? "/guide" : `/books/${verified.bookId}`;
  const backLabel = isGuide ? "Back to the Guide" : "Back to the book page";
  const amountLabel = `KSh ${verified.amount.toLocaleString()}`;
  const waPaid = `https://wa.me/254729396174?text=${encodeURIComponent(
    `Hello Edwin Kimemia, I just paid for "${title}" (${formatLabel(verified.format)}, ${amountLabel}) on edkimemia.co.ke. My M-Pesa number is ${formatPhone(verified.phone)}.${verified.receipt ? ` My M-Pesa transaction code is ${verified.receipt}.` : " I will share my M-Pesa transaction code from my SMS confirmation."}`
  )}`;
  const waOrder = `https://wa.me/254729396174?text=${encodeURIComponent(
    `Hello Edwin Kimemia, I'd like to order "${title}" (${formatLabel(verified.format)}, ${amountLabel}) on edkimemia.co.ke. My M-Pesa number is ${formatPhone(verified.phone)}. Please confirm how to pay.`
  )}`;
  const downloadUrl = `/api/books/download?orderId=${encodeURIComponent(verified.id)}&phone=${encodeURIComponent(verified.phone)}`;
  const isPaid = verified.status === "paid";
  const isHard = verified.format === "hard";
  const pdfAvailable = isPaid && !isHard ? await isPdfAvailable(verified.bookId, book?.pdfUrl) : false;

  const receiptRows: [string, string][] = [
    ["Book", title],
    ["Format", formatLabel(verified.format)],
    ["Amount paid", amountLabel],
    ["Paid from", formatPhone(verified.phone)],
    ["M-Pesa transaction code", verified.receipt || "On your M-Pesa SMS"],
    ["Order ref", verified.id],
  ];

  return (
    <div className="pb-16 md:pb-20">
      <Container className="max-w-3xl pt-10 md:pt-14">
        {isPaid ? <SuccessTracker orderId={verified.id} bookId={verified.bookId} value={verified.amount} /> : null}

        <section
          className="rounded-3xl border border-navy/10 bg-white p-8 text-center shadow-soft md:p-10"
          aria-labelledby="status-heading"
        >
          {isPaid ? (
            <>
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 ring-8 ring-teal-50">
                <CheckCircle2 className="h-10 w-10 text-teal-600" aria-hidden />
              </span>
              <p className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.22em] text-teal">Asante sana — payment confirmed</p>
              <h1 id="status-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
                Payment successful
              </h1>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-navy/70">
                Your M-Pesa payment of <strong className="text-navy">{amountLabel}</strong> for{" "}
                <strong className="text-navy">“{title}”</strong> is confirmed
                {verified.receipt ? (
                  <>
                    {" "}— receipt <strong className="text-navy">{verified.receipt}</strong>
                  </>
                ) : null}
                . Save this screen or your M-Pesa SMS; you&apos;ll need the receipt code if you ever contact us
                about this order.
              </p>
              {!verified.receipt ? (
                <div className="mx-auto max-w-md">
                  <PendingPoller orderId={verified.id} waitForReceipt />
                </div>
              ) : null}
            </>
          ) : verified.status === "failed" ? (
            <>
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50">
                <AlertCircle className="h-10 w-10 text-red-600" aria-hidden />
              </span>
              <h1 id="status-heading" className="mt-5 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
                Payment didn&apos;t go through
              </h1>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-navy/70">
                No payment was completed for “{title}” — you have not been charged for this order. The prompt
                may have timed out, been cancelled, or the balance may have been insufficient. Please try again,
                or order on WhatsApp and pay on confirmation.
              </p>
            </>
          ) : (
            <>
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 ring-8 ring-teal-50">
                <Clock className="h-10 w-10 animate-pulse text-teal-600" aria-hidden />
              </span>
              <h1 id="status-heading" className="mt-5 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
                Waiting for M-Pesa confirmation…
              </h1>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-navy/70">
                We&apos;re confirming your payment of <strong className="text-navy">{amountLabel}</strong> for{" "}
                <strong className="text-navy">“{title}”</strong> with Safaricom. If you already entered your PIN,
                this page will update by itself the moment the payment lands — please don&apos;t pay again.
              </p>
              <PendingPoller orderId={verified.id} />
            </>
          )}

          {/* Primary next step for a confirmed payment */}
          {isPaid && !isHard && pdfAvailable ? (
            <div className="mt-8">
              <a
                href={downloadUrl}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 font-heading text-sm font-bold text-white shadow-card hover:bg-navy-700"
              >
                <Download className="h-4 w-4" aria-hidden /> Download your PDF now
              </a>
              <p className="mt-3 text-xs leading-5 text-navy/55">
                Tied to {formatPhone(verified.phone)} for this order. Trouble downloading? Message us on WhatsApp
                with your receipt and we&apos;ll send the file directly.
              </p>
            </div>
          ) : null}

          {isPaid && !isHard && !pdfAvailable ? (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-amber-200 bg-amber-50 p-5 text-left" role="status">
              <p className="font-heading font-bold text-amber-900">Your file is being prepared for delivery</p>
              <p className="mt-1 text-sm leading-6 text-amber-900/80">
                Your payment is fully confirmed. Tap below with your M-Pesa receipt and we&apos;ll send your PDF
                right away — or refresh this page shortly to download it here.
              </p>
              <a
                href={waPaid}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Send me my PDF on WhatsApp
              </a>
            </div>
          ) : null}

          {isPaid && isHard ? (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-teal-100 bg-teal-50 p-5 text-left" role="status">
              <p className="inline-flex items-center gap-2 font-heading font-bold text-teal-700">
                <Truck className="h-5 w-5" aria-hidden /> Your hardcopy is booked in
              </p>
              <p className="mt-1 text-sm leading-6 text-navy/70">
                We&apos;ll confirm delivery details with you on WhatsApp
                {verified.location ? (
                  <>
                    {" "}for <strong className="text-navy">{verified.location}</strong>
                  </>
                ) : null}
                . Tap below to share your receipt and delivery details so we can dispatch fastest.
              </p>
              <a
                href={waPaid}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Confirm delivery on WhatsApp
              </a>
            </div>
          ) : null}

          {verified.status === "failed" ? (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-heading text-sm font-bold text-white hover:bg-navy-700"
              >
                Try payment again <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={waOrder}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Order on WhatsApp instead
              </a>
            </div>
          ) : null}
        </section>

        {/* Receipt summary */}
        <section className="mt-6 rounded-3xl border border-navy/10 bg-white p-6 shadow-card md:p-8" aria-label="Payment details">
          <p className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">
            <Receipt className="h-4 w-4" aria-hidden /> Payment details
          </p>
          <div className="mt-4 flex items-start gap-4">
            {book?.coverImage ? (
              <span className="hidden shrink-0 overflow-hidden rounded-xl ring-1 ring-navy/10 sm:block" aria-hidden>
                <Image src={book.coverImage} alt="" width={144} height={216} className="h-24 w-16 object-cover object-top" />
              </span>
            ) : null}
            <dl className="min-w-0 flex-1 divide-y divide-navy/5">
              {receiptRows.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <dt className="shrink-0 font-bold text-navy/55">{k}</dt>
                  <dd className="min-w-0 truncate text-right font-semibold text-navy" title={v}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-4 text-xs leading-5 text-navy/55">
            Status:{" "}
            <strong className="text-navy">
              {isPaid ? "Paid" : verified.status === "failed" ? "Not completed" : "Confirming with Safaricom…"}
            </strong>{" "}
            · Keep this page bookmarked — it always shows the latest state of this order.
          </p>
        </section>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-6 py-3 font-heading text-sm font-bold text-navy hover:border-teal hover:text-teal-600"
          >
            <ArrowRight className="h-4 w-4" aria-hidden /> {backLabel}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-6 py-3 font-heading text-sm font-bold text-navy hover:border-teal hover:text-teal-600"
          >
            <Home className="h-4 w-4" aria-hidden /> Home
          </Link>
          {isPaid ? (
            <a
              href={waPaid}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-heading text-sm font-bold text-white hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Confirm on WhatsApp
            </a>
          ) : null}
        </div>

        <div className="mt-8">
          <Disclaimer />
        </div>
      </Container>
    </div>
  );
}
