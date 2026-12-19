import { NextResponse } from "next/server";
import { updateOrderByCheckout } from "@/lib/orders";

/**
 * Daraja STK callback. Safaricom POSTs the transaction result here.
 * Set MPESA_CALLBACK_URL to https://<domain>/api/mpesa/callback
 *
 * Note: callbacks can be lost or arrive out of order. This handler is
 * idempotent ("paid" always wins — see src/lib/orders.ts) and the status
 * endpoint reconciles any order still stuck in "pending" via the STK
 * Push Query, so a lost callback never strands a paying customer.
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

    if (checkoutId) {
      await updateOrderByCheckout(checkoutId, resultCode === 0 ? "paid" : "failed", receipt || undefined);
    }
    console.log("M-Pesa callback:", checkoutId, resultCode === 0 ? "PAID" : "FAILED", receipt);
  } catch (e) {
    console.error("callback handling failed", e);
  }

  // Always acknowledge so Safaricom stops retrying.
  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
