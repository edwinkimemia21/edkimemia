"use client";

import { useEffect, useRef } from "react";

/** Fires the generic purchase_completed dataLayer event once, when the confirmed-payment screen renders. */
export default function SuccessTracker({
  orderId,
  bookId,
  value,
}: {
  orderId: string;
  bookId: string;
  value: number;
}) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    try {
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "purchase_completed", orderId, bookId, value, currency: "KES" });
    } catch {
      // analytics must never break the confirmation screen
    }
  }, [orderId, bookId, value]);

  return null;
}
