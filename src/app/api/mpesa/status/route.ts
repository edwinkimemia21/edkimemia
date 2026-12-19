import { NextResponse } from "next/server";
import { mpesaConfigured, queryStkStatus } from "@/lib/mpesa";
import { getOrderByCheckoutId, getOrderById, updateOrderByCheckout, type OrderRecord } from "@/lib/orders";

/**
 * Pollable order status for the checkout UI. No phone numbers or secrets
 * are exposed — knowing an orderId only reveals its payment state.
 *
 * Reconciliation: if the order is still pending and Safaricom's callback
 * hasn't landed, this endpoint asks Daraja directly (STK Push Query),
 * rate-limited to one query per order per interval, and records a
 * definitive paid/failed answer. The checkout polls this every few
 * seconds, so a successful payment reaches the success page even when
 * the callback was lost.
 */
export const dynamic = "force-dynamic";

const QUERY_INTERVAL_MS = 10_000;
const QUERY_WINDOW_MS = 15 * 60_000;
const lastQueryAtByOrder = new Map<string, number>();

function shouldQueryDaraja(order: OrderRecord): boolean {
  if (!mpesaConfigured()) return false;
  if (order.status !== "pending" && order.status !== "initiated") return false;
  if (!order.checkoutRequestID) return false;
  const created = order.createdAt ? Date.parse(order.createdAt) : NaN;
  const now = Date.now();
  if (!Number.isNaN(created)) {
    if (now - created < 4_000) return false; // give the callback a head start
    if (now - created > QUERY_WINDOW_MS) return false; // too old to reconcile by query
  }
  const last = lastQueryAtByOrder.get(order.id) || 0;
  if (now - last < QUERY_INTERVAL_MS) return false;
  lastQueryAtByOrder.set(order.id, now);
  return true;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId") || "";
  const checkoutRequestID = searchParams.get("checkoutRequestID") || "";
  if (!orderId && !checkoutRequestID) {
    return NextResponse.json({ error: "Missing orderId." }, { status: 400 });
  }

  let order: OrderRecord | null = null;
  try {
    order = orderId ? await getOrderById(orderId) : await getOrderByCheckoutId(checkoutRequestID);
  } catch {
    order = null;
  }
  if (!order) return NextResponse.json({ status: "unknown" });

  // Safety net for a lost/late callback: reconcile with Daraja directly.
  if (shouldQueryDaraja(order)) {
    try {
      const outcome = await queryStkStatus(order.checkoutRequestID);
      if (outcome.kind === "paid" || outcome.kind === "failed") {
        const updated = await updateOrderByCheckout(order.checkoutRequestID, outcome.kind);
        if (updated) order = updated;
      }
      // "pending"/"unknown" (still processing, rate-limited, unrecognised
      // code): leave the order untouched and let the next poll retry.
    } catch (e) {
      console.warn("STK query reconciliation failed:", e);
    }
  }

  return NextResponse.json({
    orderId: order.id,
    status: order.status,
    format: order.format,
    bookId: order.bookId,
    ...(order.bookTitle ? { bookTitle: order.bookTitle } : {}),
    amount: order.amount,
    receipt: order.receipt ?? null,
  });
}
