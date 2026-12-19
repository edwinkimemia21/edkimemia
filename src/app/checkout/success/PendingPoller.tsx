"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw } from "lucide-react";

const POLL_INTERVAL_MS = 4000;
const MAX_CHECKS = 75; // ~5 minutes of automatic polling, then manual checks

/**
 * Shown on /checkout/success while the payment is still pending — and,
 * with waitForReceipt, on an already-paid order whose M-Pesa transaction
 * code hasn't been recorded yet (e.g. payment confirmed via the STK
 * query before the callback carrying the code arrives).
 * Polls the status endpoint; when the awaited outcome lands the server
 * component re-renders via router.refresh().
 */
export default function PendingPoller({
  orderId,
  waitForReceipt = false,
}: {
  orderId: string;
  waitForReceipt?: boolean;
}) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [runId, setRunId] = useState(0);
  const finishedRef = useRef(false);

  const checkNow = useCallback(async (): Promise<boolean> => {
    if (finishedRef.current) return true;
    setChecking(true);
    try {
      const res = await fetch(`/api/mpesa/status?orderId=${encodeURIComponent(orderId)}`, { cache: "no-store" });
      const j = (await res.json().catch(() => ({}))) as { status?: string; receipt?: string | null };
      const finished = waitForReceipt
        ? j.status === "paid" && Boolean(j.receipt)
        : j.status === "paid" || j.status === "failed";
      if (finished) {
        finishedRef.current = true;
        router.refresh();
        return true;
      }
    } catch {
      // Network hiccup — keep polling.
    } finally {
      setChecking(false);
    }
    return false;
  }, [orderId, router, waitForReceipt]);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let count = 0;
    finishedRef.current = false;
    setTimedOut(false);

    const tick = async () => {
      if (cancelled || finishedRef.current) return;
      count += 1;
      const finished = await checkNow();
      if (cancelled || finished || finishedRef.current) return;
      if (count >= MAX_CHECKS) {
        setTimedOut(true);
        return;
      }
      timer = setTimeout(tick, POLL_INTERVAL_MS);
    };

    timer = setTimeout(tick, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [checkNow, runId]);

  async function handleManualCheck() {
    if (timedOut) {
      setRunId((r) => r + 1); // resume automatic polling
      return;
    }
    await checkNow();
  }

  return (
    <div className="mt-6">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-teal-700" role="status">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        {timedOut
          ? waitForReceipt
            ? "Your payment is confirmed — the transaction code hasn't arrived from Safaricom yet."
            : "Still no confirmation from M-Pesa yet."
          : waitForReceipt
            ? "Fetching your M-Pesa transaction code…"
            : "This page checks automatically — keep it open and don't pay again."}
      </p>
      {timedOut ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-navy/65">
          {waitForReceipt
            ? "Your payment is already confirmed. The transaction code is in your M-Pesa SMS — tap below to check again, or share that code on WhatsApp."
            : "If you already received an M-Pesa SMS confirmation, tap below to check again — or message us on WhatsApp with your receipt and we'll complete your order right away."}
        </p>
      ) : null}
      <div className="mt-4">
        <button
          type="button"
          onClick={handleManualCheck}
          disabled={checking}
          className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-6 py-2.5 text-sm font-bold text-navy hover:border-teal hover:text-teal-600 disabled:opacity-60"
        >
          {" "}
          <RefreshCw className={`h-4 w-4 ${checking ? "animate-spin" : ""}`} aria-hidden />
          {checking
            ? "Checking…"
            : timedOut
              ? waitForReceipt
                ? "Check for transaction code again"
                : "Check payment status again"
              : waitForReceipt
                ? "Check for transaction code now"
                : "I've entered my PIN — check now"}
        </button>
      </div>
    </div>
  );
}
