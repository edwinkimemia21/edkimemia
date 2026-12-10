import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

/** Pollable order status for the checkout UI. No secrets exposed. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId") || "";
  const checkoutRequestID = searchParams.get("checkoutRequestID") || "";
  if (!orderId && !checkoutRequestID) {
    return NextResponse.json({ error: "Missing orderId." }, { status: 400 });
  }

  try {
    const { hasDatabase, ensureOrdersTable, getOrderById } = await import("@/lib/postgres");
    if (hasDatabase()) {
      await ensureOrdersTable().catch(() => false);
      if (orderId) {
        const row = await getOrderById(orderId);
        if (row) {
          return NextResponse.json({
            orderId: row.id,
            status: row.status,
            format: row.format,
            bookId: row.book_id,
            amount: row.amount,
            receipt: row.receipt,
          });
        }
      }
    }
  } catch {
    // fall through to file
  }

  try {
    const orders = JSON.parse(
      await fs.readFile(path.join(process.cwd(), "data", "orders.json"), "utf-8")
    ) as Record<string, unknown>[];
    const found = orders.find((o) =>
      orderId ? o.id === orderId : o.checkoutRequestID === checkoutRequestID
    );
    if (!found) return NextResponse.json({ status: "unknown" });
    return NextResponse.json({
      orderId: found.id,
      status: found.status,
      format: found.format,
      bookId: found.bookId,
      amount: found.amount,
      receipt: found.receipt ?? null,
    });
  } catch {
    return NextResponse.json({ status: "unknown" });
  }
}
