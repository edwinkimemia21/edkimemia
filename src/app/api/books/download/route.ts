import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { readDb } from "@/lib/store";
import { normalisePhone } from "@/lib/mpesa";

/**
 * Softcopy delivery. Verifies the M-Pesa order is PAID for this book and the
 * phone number matches, then streams the PDF uploaded from Admin → Books.
 * GET /api/books/download?orderId=ord-...&phone=0729000000
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId") || "";
  const phoneRaw = searchParams.get("phone") || "";
  if (!orderId || !phoneRaw) {
    return NextResponse.json({ error: "Missing orderId or phone." }, { status: 400 });
  }
  const phone = normalisePhone(phoneRaw);
  if (!phone) return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });

  // 1. Verify order is paid (Postgres first, file fallback).
  let order: { bookId: string; format: string; status: string; phone: string } | null = null;
  try {
    const { hasDatabase, getOrderById } = await import("@/lib/postgres");
    if (hasDatabase()) {
      const row = await getOrderById(orderId);
      if (row) order = { bookId: row.book_id, format: row.format, status: row.status, phone: row.phone };
    }
  } catch {
    // fall through
  }
  if (!order) {
    try {
      const orders = JSON.parse(
        await fs.readFile(path.join(process.cwd(), "data", "orders.json"), "utf-8")
      ) as Record<string, unknown>[];
      const found = orders.find((o) => o.id === orderId);
      if (found) {
        order = {
          bookId: String(found.bookId),
          format: String(found.format),
          status: String(found.status),
          phone: String(found.phone),
        };
      }
    } catch {
      // ignore
    }
  }
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  if (order.status !== "paid") {
    return NextResponse.json({ error: "Payment not confirmed yet. Complete the M-Pesa prompt first." }, { status: 402 });
  }
  if (order.format !== "soft") {
    return NextResponse.json({ error: "Softcopy download is only for softcopy orders." }, { status: 400 });
  }
  if (order.phone !== phone) {
    return NextResponse.json({ error: "Phone number does not match this order." }, { status: 403 });
  }

  const db = await readDb();
  const book = db.books.find((b) => b.id === order!.bookId);
  if (!book) return NextResponse.json({ error: "Book not found." }, { status: 404 });

  // 2a. Durable bytes from Postgres.
  try {
    const { getBookFile } = await import("@/lib/postgres");
    const stored = await getBookFile(book.id);
    if (stored) {
      const filename = stored.filename.endsWith(".pdf")
        ? stored.filename
        : `${book.title.replace(/[^a-z0-9]+/gi, "-").slice(0, 60)}.pdf`;
      return new NextResponse(new Uint8Array(stored.data), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Cache-Control": "private, no-store",
        },
      });
    }
  } catch {
    // fall through to file
  }

  // 2b. Static file fallback (local dev / pre-DB uploads).
  if (book.pdfUrl && book.pdfUrl.startsWith("/")) {
    try {
      const rel = book.pdfUrl.split("?")[0].replace(/^\/+/, "");
      const data = await fs.readFile(path.join(process.cwd(), "public", rel));
      const filename = `${book.title.replace(/[^a-z0-9]+/gi, "-").slice(0, 60)}.pdf`;
      return new NextResponse(new Uint8Array(data), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Cache-Control": "private, no-store",
        },
      });
    } catch {
      // fall through to 404
    }
  }

  return NextResponse.json(
    { error: "Softcopy file not uploaded yet. Contact us on WhatsApp 0729 396 174 with your receipt and we'll send it." },
    { status: 404 }
  );
}
