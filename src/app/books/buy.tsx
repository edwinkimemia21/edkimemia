"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export interface BuyableBook {
  id: string;
  title: string;
  softPrice: number;
  hardPrice: number;
  deliveryFee: number;
}

export default function BuyBook({ book, inline = false }: { book: BuyableBook; inline?: boolean }) {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<"soft" | "hard">("soft");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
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

  const amount = format === "soft" ? book.softPrice : book.hardPrice + book.deliveryFee;
  const downloadUrl =
    orderId && payStatus === "paid" && format === "soft"
      ? `/api/books/download?orderId=${encodeURIComponent(orderId)}&phone=${encodeURIComponent(phone)}`
      : "";
  const successUrl = orderId
    ? `/checkout/success?orderId=${encodeURIComponent(orderId)}&phone=${encodeURIComponent(phone)}`
    : "";

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setMessage("");
    setPollTimedOut(false);
    try {
      const res = await fetch("/api/mpesa/stk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: book.id, format, phone, name, location }),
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
    }
  }

  async function pollStatus(id: string, phoneValue: string) {
    for (let i = 0; i < 30; i++) {
      await new Promise((r) => setTimeout(r, 4000));
      if (pollCancelledRef.current) return;
      try {
        const res = await fetch(`/api/mpesa/status?orderId=${encodeURIComponent(id)}`);
        const j = await res.json();
        if (j.status === "paid" || j.status === "failed") {
          setPayStatus(j.status);
          if (j.status === "paid") {
            // Payment confirmed — go straight to the confirmation page
            // (softcopy download / hardcopy delivery details live there).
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

  const panel = (
    <>
      {state === "done" ? (
        <div className="rounded-2xl bg-teal-50 border border-teal-100 p-5 text-center">
          <p className="font-heading text-lg font-bold text-navy">Prompt sent ✓</p>
          <p className="mt-2 text-sm text-navy/70">{message}</p>
          {payStatus === "pending" && (
            <p className="mt-3 text-sm font-bold text-teal-700">Waiting for M-Pesa confirmation… enter your PIN. This page updates automatically.</p>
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
          {format === "soft" && payStatus === "paid" && downloadUrl && (
            <div className="mt-4 rounded-2xl bg-white border border-teal-200 p-4">
              <p className="font-heading font-bold text-teal-700">Payment confirmed ✓</p>
              <a href={downloadUrl} className="mt-3 inline-block rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white">
                Download PDF now
              </a>
              <p className="mt-2 text-xs text-navy/55">Link is tied to {phone} for this order.</p>
            </div>
          )}
          {format === "hard" && payStatus === "paid" && (
            <div className="mt-4 rounded-2xl bg-white border border-teal-200 p-4">
              <p className="font-heading font-bold text-teal-700">Payment confirmed ✓</p>
              <p className="mt-1 text-sm text-navy/70">
                Your hardcopy order is booked in. We&apos;ll confirm delivery on WhatsApp — keep your M-Pesa receipt handy.
              </p>
            </div>
          )}
          {payStatus === "failed" && (
            <p className="mt-3 text-sm font-bold text-red-700">Payment failed or was cancelled. Try again or order on WhatsApp.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {!inline && (
              <button onClick={() => setOpen(false)} className="rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white">Done</button>
            )}
            <a
              href={`https://wa.me/254729396174?text=${encodeURIComponent(`Hello, I just paid for "${book.title}" (${format}, KSh ${amount}). My M-Pesa number is ${phone}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-white"
            >
              Confirm on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={pay} className="grid gap-4">
          {book.deliveryFee === 0 ? (
            <p className="rounded-2xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-800">
              Digital PDF · KSh {book.softPrice.toLocaleString()} · Instant delivery
            </p>
          ) : (
          <div className="grid grid-cols-2 gap-2">
            {(["soft", "hard"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => { setFormat(f); setPayStatus("unknown"); setOrderId(""); setPollTimedOut(false); }}
                className={`rounded-2xl border-2 px-4 py-3 text-left transition-colors ${
                  format === f ? "border-gold bg-gold-100/50" : "border-navy/10 bg-mist"
                }`}
              >
                <span className="block font-heading text-sm font-bold capitalize">{f}copy</span>
                <span className="block text-sm font-bold text-teal-600">
                  KSh {(f === "soft" ? book.softPrice : book.hardPrice + book.deliveryFee).toLocaleString()}
                  {f === "hard" ? <span className="block text-[11px] font-medium text-navy/55">incl. delivery</span> : null}
                </span>
              </button>
            ))}
          </div>
          )}
          <label className="block text-sm font-bold">
            M-Pesa phone number *
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0729 000 000" inputMode="tel" required className="mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3" />
          </label>
          {format === "hard" && (
            <>
              <label className="block text-sm font-bold">
                Full name *
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required={format === "hard"} className="mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3" />
              </label>
              <label className="block text-sm font-bold">
                Delivery location *
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Town / estate / landmark" required={format === "hard"} className="mt-1.5 w-full rounded-2xl border border-navy/15 bg-mist px-4 py-3" />
              </label>
            </>
          )}
          {state === "error" && (
            <p className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800" role="alert">{message}</p>
          )}
          <button disabled={state === "sending"} className="rounded-full bg-[#0e7a3d] px-6 py-3.5 font-heading text-sm font-bold text-white hover:bg-[#0b6533] disabled:opacity-60">
            {state === "sending" ? "Sending prompt…" : `Pay KSh ${amount.toLocaleString()} with M-Pesa`}
          </button>
          <p className="text-center text-xs text-navy/55">
            You will receive an M-Pesa STK prompt on your phone — enter your PIN to complete.
          </p>
        </form>
      )}
    </>
  );

  if (inline) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-white p-6 md:p-8 shadow-card">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">M-Pesa checkout</p>
        <h2 className="mt-2 font-heading text-2xl font-bold">Buy “{book.title}”</h2>
        <div className="mt-5">{panel}</div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {book.deliveryFee === 0 ? (
        <p className="text-sm font-bold text-navy">
          Digital PDF <span className="text-teal-600">KSh {book.softPrice.toLocaleString()}</span>
          <span className="text-navy/55 font-medium"> · Instant delivery</span>
        </p>
      ) : (
      <p className="text-sm font-bold text-navy">
        Softcopy <span className="text-teal-600">KSh {book.softPrice.toLocaleString()}</span>
        <span className="mx-2 text-navy/30">·</span>
        Hardcopy <span className="text-teal-600">KSh {book.hardPrice.toLocaleString()}</span>
        <span className="text-navy/55 font-medium"> + KSh {book.deliveryFee.toLocaleString()} delivery</span>
      </p>
      )}
      <button
        onClick={() => {
          setOpen(true);
          setState("idle");
          setMessage("");
          setOrderId("");
          setPayStatus("unknown");
          setPollTimedOut(false);
        }}
        className="mt-3 w-full rounded-full bg-navy px-5 py-3 font-heading text-sm font-bold text-white hover:bg-navy-700"
      >
        Buy with M-Pesa
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/70 p-4" role="dialog" aria-modal="true" aria-label={`Buy ${book.title}`}>
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-7 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-teal">M-Pesa checkout</p>
                <h3 className="mt-1 font-heading text-xl font-bold">{book.title}</h3>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full border border-navy/15 px-3 py-1.5 text-sm font-bold" aria-label="Close">
                ✕
              </button>
            </div>
            <div className="mt-5">{panel}</div>
          </div>
        </div>
      )}
    </div>
  );
}
