"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck, Smartphone, Lock, CheckCircle2, AlertCircle } from "lucide-react";

const BOOK_ID = "kidney-health-education-guide";
const PRICE = 1499;

function track(event: string, data?: Record<string, unknown>) {
  try {
    // Analytics-ready: pushes to dataLayer (GTM/GA4) and dispatches a DOM event.
    (window as unknown as { dataLayer?: unknown[] }).dataLayer =
      (window as unknown as { dataLayer?: unknown[] }).dataLayer || [];
    ((window as unknown as { dataLayer: unknown[] }).dataLayer as unknown[]).push({
      event,
      ...data,
    });
    window.dispatchEvent(new CustomEvent("guide-analytics", { detail: { event, ...data } }));
  } catch {
    // no-op
  }
}

export default function GuideBuy({ compact = false, ns = "guide" }: { compact?: boolean; ns?: string }) {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState("");
  const [payStatus, setPayStatus] = useState<"pending" | "paid" | "failed" | "unknown">("unknown");
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const router = useRouter();
  const pollCancelledRef = useRef(false);

  useEffect(() => {
    pollCancelledRef.current = false;
    return () => {
      pollCancelledRef.current = true;
    };
  }, []);

  const downloadUrl =
    orderId && payStatus === "paid"
      ? `/api/books/download?orderId=${encodeURIComponent(orderId)}&phone=${encodeURIComponent(phone)}`
      : "";
  const successUrl = orderId
    ? `/checkout/success?orderId=${encodeURIComponent(orderId)}&phone=${encodeURIComponent(phone)}`
    : "";

  async function pollStatus(id: string, phoneValue: string) {
    for (let i = 0; i < 30; i++) {
      await new Promise((r) => setTimeout(r, 4000));
      if (pollCancelledRef.current) return;
      try {
        const res = await fetch(`/api/mpesa/status?orderId=${encodeURIComponent(id)}`);
        const j = await res.json();
        if (j.status === "paid" || j.status === "failed") {
          setPayStatus(j.status);
          track(j.status === "paid" ? "guide_purchase_completed" : "guide_purchase_failed", {
            orderId: id,
            value: PRICE,
            currency: "KES",
          });
          if (j.status === "paid") {
            // Payment confirmed — go straight to the confirmation page.
            router.push(
              `/checkout/success?orderId=${encodeURIComponent(id)}&phone=${encodeURIComponent(phoneValue)}`
            );
          }
          return;
        }
      } catch {
        // keep polling
      }
    }
    if (!pollCancelledRef.current) setPollTimedOut(true);
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setMessage("");
    setPollTimedOut(false);
    track("guide_checkout_started", { value: PRICE, currency: "KES" });
    try {
      const res = await fetch("/api/mpesa/stk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: BOOK_ID, format: "soft", phone, name: "", location: "" }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Payment failed.");
      setState("done");
      setMessage(json.message);
      if (json.orderId) {
        setOrderId(json.orderId);
        setPayStatus("pending");
        pollStatus(json.orderId, phone);
      }
    } catch (err: unknown) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Payment failed.");
      track("guide_checkout_error", { error: String(err) });
    }
  }

  return (
    <div
      className={`rounded-3xl border border-gold/40 bg-white shadow-soft ${compact ? "p-6" : "p-6 md:p-8"}`}
      id={`${ns}-buy-box`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
          Secure M-Pesa checkout
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-800">
          <Lock className="h-3 w-3" aria-hidden /> SSL secured
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-heading text-4xl font-bold tracking-tight text-navy">
            KSh {PRICE.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-navy/60">One-time payment · Digital access</p>
        </div>
        <div className="text-right text-xs font-bold text-navy/60">
          <p className="inline-flex items-center gap-1">
            <Smartphone className="h-3.5 w-3.5" aria-hidden /> Phone · Tablet · Computer
          </p>
        </div>
      </div>

      {state === "done" ? (
        <div className="mt-5 rounded-2xl border border-teal-100 bg-teal-50 p-5 text-center">
          <p className="inline-flex items-center gap-2 font-heading text-lg font-bold text-navy">
            <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden /> Prompt sent
          </p>
          <p className="mt-2 text-sm leading-6 text-navy/70">{message}</p>
          {payStatus === "pending" && (
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Waiting for M-Pesa confirmation… enter
              your PIN. This page updates automatically.
            </p>
          )}
          {payStatus === "pending" && pollTimedOut && successUrl && (
            <p className="mt-2 text-sm text-navy/70">
              Still waiting?{" "}
              <a href={successUrl} className="font-bold text-teal underline">
                Open the payment confirmation page →
              </a>{" "}
              — it keeps checking until your payment lands.
            </p>
          )}
          {payStatus === "paid" && downloadUrl && (
            <div className="mt-4 rounded-2xl border border-teal-200 bg-white p-4">
              <p className="font-heading font-bold text-teal-700">Payment confirmed</p>
              <a
                href={downloadUrl}
                onClick={() => track("guide_download_started", { orderId })}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white hover:bg-navy-700"
              >
                Download PDF now
              </a>
              <p className="mt-2 text-xs text-navy/55">Link is tied to {phone} for this order.</p>
            </div>
          )}
          {payStatus === "failed" && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-red-700" role="alert">
              <AlertCircle className="h-4 w-4" aria-hidden /> Payment failed or was cancelled. Try again or
              order on WhatsApp.
            </p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <a
              href={`https://wa.me/254729396174?text=${encodeURIComponent(
                `Hello, I just paid for the Kidney Health Education Guide (KSh ${PRICE}). My M-Pesa number is ${phone}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110"
            >
              Confirm on WhatsApp
            </a>
            <button
              onClick={() => {
                setState("idle");
                setPayStatus("unknown");
                setOrderId("");
                setPollTimedOut(false);
              }}
              className="rounded-full border border-navy/15 px-6 py-2.5 text-sm font-bold text-navy hover:border-teal"
            >
              Try again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={pay} className="mt-5 grid gap-4" aria-label="Buy the Kidney Health Education Guide">
          <label className="block text-sm font-bold text-navy" htmlFor={`${ns}-phone`}>
            M-Pesa phone number
            <input
              id={`${ns}-phone`}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0729 000 000"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-describedby={`${ns}-phone-help`}
              className="mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3.5 text-[15px] font-medium"
            />
          </label>
          <p id={`${ns}-phone-help`} className="text-xs leading-5 text-navy/55">
            Enter the Safaricom number you will pay with. You will receive an STK prompt — enter your M-Pesa
            PIN to complete.
          </p>
          {state === "error" && (
            <p
              className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800"
              role="alert"
            >
              {message}{" "}
              <a
                className="font-bold underline"
                target="_blank"
                rel="noreferrer"
                href={`https://wa.me/254729396174?text=${encodeURIComponent(
                  "Hello Edwin Kimemia, I'd like to order the Kidney Health Education Guide (KSh 1499, digital PDF)."
                )}`}
              >
                Or order on WhatsApp →
              </a>
            </p>
          )}
          <button
            disabled={state === "sending"}
            data-analytics="guide_buy_now"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0e7a3d] px-6 py-4 font-heading text-[15px] font-bold text-white transition-all hover:bg-[#0b6533] disabled:opacity-60"
          >
            {state === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending prompt…
              </>
            ) : (
              <>BUY THE GUIDE NOW — KSh {PRICE.toLocaleString()}</>
            )}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-navy/55">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Validated server-side · Receipt stored ·
            Download protected per order
          </p>
        </form>
      )}

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-navy/10 pt-5 text-center">
        {[
          ["Instant delivery", "Paid PDF link"],
          ["All devices", "Phone + laptop"],
          ["7 bonuses", "Included free"],
        ].map(([t, s]) => (
          <div key={t} className="rounded-2xl bg-mist px-2 py-3">
            <p className="font-heading text-[13px] font-bold text-navy">{t}</p>
            <p className="text-[11px] text-navy/55">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
