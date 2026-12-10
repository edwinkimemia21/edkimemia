import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { readDb } from "@/lib/store";
import { mpesaConfigured, normalisePhone, initiateStkPush } from "@/lib/mpesa";

const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

async function readOrders(): Promise<Record<string, unknown>[]> {
  try {
    return JSON.parse(await fs.readFile(ORDERS_FILE, "utf-8")) as Record<string, unknown>[];
  } catch {
    return [];
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const bookId = String(body.bookId || "");
  const format = String(body.format || "");
  const phoneRaw = String(body.phone || "");
  const name = String(body.name || "").trim().slice(0, 120);
  const location = String(body.location || "").trim().slice(0, 200);

  if (!bookId) return NextResponse.json({ error: "Choose a book." }, { status: 400 });
  if (format !== "soft" && format !== "hard") {
    return NextResponse.json({ error: "Choose softcopy or hardcopy." }, { status: 400 });
  }
  const phone = normalisePhone(phoneRaw);
  if (!phone) {
    return NextResponse.json({ error: "Enter a valid Safaricom number, e.g. 0729 000 000." }, { status: 400 });
  }
  if (format === "hard" && location.length < 3) {
    return NextResponse.json({ error: "Add a delivery location for hardcopy orders." }, { status: 400 });
  }

  const db = await readDb();
  const book = db.books.find((b) => b.id === bookId && b.status === "published");
  if (!book) return NextResponse.json({ error: "Book not available." }, { status: 404 });

  const soft = book.softPrice ?? 499;
  const hard = book.hardPrice ?? 999;
  const delivery = book.deliveryFee ?? 300;
  const amount = format === "soft" ? soft : hard + delivery;

  const order = {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    at: new Date().toISOString(),
    bookId: book.id,
    bookTitle: book.title,
    format,
    amount,
    phone,
    name,
    location: format === "hard" ? location : "",
    status: "initiated",
    checkoutRequestID: "",
    merchantRequestID: "",
  };

  if (!mpesaConfigured()) {
    return NextResponse.json(
      {
        error:
          "M-Pesa payments are not configured yet. Your order was noted — please complete purchase via WhatsApp (0729 396 174).",
      },
      { status: 503 }
    );
  }

  try {
    const stk = await initiateStkPush({
      phone,
      amount,
      accountRef: `${book.id}-${format}`.slice(0, 20),
      description: `${book.title} ${format}`.slice(0, 20),
    });
    order.status = "pending";
    order.checkoutRequestID = stk.CheckoutRequestID;
    order.merchantRequestID = stk.MerchantRequestID;
    // Durable persistence: Postgres first (survives Vercel), file as fallback.
    try {
      const { hasDatabase, insertOrder } = await import("@/lib/postgres");
      if (hasDatabase()) {
        await insertOrder({
          id: order.id,
          bookId: order.bookId,
          format: order.format,
          amount: order.amount,
          phone: order.phone,
          name: order.name,
          location: order.location,
          checkoutRequestID: order.checkoutRequestID,
          merchantRequestID: order.merchantRequestID,
        });
      }
    } catch (e) {
      console.warn("Order Postgres save failed:", e);
    }
    // Best-effort file persistence: Vercel's filesystem is ephemeral/read-only,
    // so never fail the payment if the local JSON write fails.
    try {
      const orders = await readOrders();
      orders.push(order);
      await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
      await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
    } catch (e) {
      console.warn("Order persistence skipped (ephemeral FS):", e);
    }
    return NextResponse.json({
      ok: true,
      message: `M-Pesa prompt sent to ${phone}. Enter your PIN to pay KSh ${amount.toLocaleString()}.`,
      orderId: order.id,
      checkoutRequestID: order.checkoutRequestID,
    });
  } catch (e) {
    console.error("STK push failed:", e);
    return NextResponse.json(
      { error: "Could not send the M-Pesa prompt. Try again or order via WhatsApp (0729 396 174)." },
      { status: 502 }
    );
  }
}
