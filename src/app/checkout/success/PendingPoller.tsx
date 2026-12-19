"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw } from "lucide-react";

const POLL_INTERVAL_MS = 4000;
const MAX_CHECKS = 75; // ~5 minutes of automatic polling, then manual checks

/**
 * Shown on /checkout/success while the payment is still pending.
 * Polls the status endpoint; as soon as Daraja confirms an outcome the
 * server component re-renders (paid → success screen, failed → retry
 * screen) via router.refresh().
 */
export default function PendingPoller({ orderId }: { orderId: string }) {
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
      const j = (await res.json().catch(() => ({}))) as { status?: string };
      if (j.status === "paid" || j.status === "failed") {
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
  }, [orderId, router]);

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
          ? "Still no confirmation from M-Pesa yet."
          : "This page checks automatically — keep it open and don't pay again."}
      </p>
      {timedOut ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-navy/65">
          If you already received an M-Pesa SMS confirmation, tap below to check again — or message us on
          WhatsApp with your receipt and we&apos;ll complete your order right away.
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
          {checking ? "Checking…" : timedOut ? "Check payment status again" : "I've entered my PIN — check now"}
        </button>
      </div>
    </div>
  );
}
