import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

/**
 * Daraja STK callback. Safaricom POSTs the transaction result here.
 * Set MPESA_CALLBACK_URL to https://<domain>/api/mpesa/callback
 */
export async function GET() {
  return NextResponse.json({ ok: true, service: "mpesa-callback" });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Invalid payload" });
  }

  try {
    const stk = (body?.Body as Record<string, unknown>)?.stkCallback as Record<string, unknown> | undefined;
    const checkoutId = String(stk?.CheckoutRequestID || "");
    const resultCode = Number(stk?.ResultCode ?? -1);
    let receipt = "";
    const items = (stk?.CallbackMetadata as Record<string, unknown>)?.Item as
      | { Name: string; Value?: string | number }[]
      | undefined;
    if (Array.isArray(items)) {
      receipt = String(items.find((i) => i.Name === "MpesaReceiptNumber")?.Value || "");
    }

    let orders: Record<string, unknown>[] = [];
    try {
      orders = JSON.parse(await fs.readFile(ORDERS_FILE, "utf-8")) as Record<string, unknown>[];
    } catch {
      orders = [];
    }
    const idx = orders.findIndex((o) => o.checkoutRequestID === checkoutId);
    if (idx >= 0) {
      orders[idx] = {
        ...orders[idx],
        status: resultCode === 0 ? "paid" : "failed",
        receipt: receipt || undefined,
        callbackAt: new Date().toISOString(),
      };
      try {
        await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
      } catch {
        // Vercel filesystem is ephemeral — log only, still acknowledge.
      }
    }
    // Durable status in Postgres (source of truth for downloads).
    try {
      const { updateOrderByCheckout } = await import("@/lib/postgres");
      await updateOrderByCheckout(checkoutId, resultCode === 0 ? "paid" : "failed", receipt);
    } catch (e) {
      console.warn("Order Postgres update failed:", e);
    }
    console.log("M-Pesa callback:", checkoutId, resultCode === 0 ? "PAID" : "FAILED", receipt);
  } catch (e) {
    console.error("callback handling failed", e);
  }

  // Always acknowledge so Safaricom stops retrying.
  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
