"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
      form.reset();
    } catch (err: unknown) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-teal-50 border border-teal-100 p-8 text-center">
        <p className="font-heading text-2xl font-bold text-navy">Thank you — message received.</p>
        <p className="mt-2 text-navy/70">Your enquiry has been recorded. Please allow 3–5 working days for a reply.</p>
        <button onClick={() => setStatus("idle")} className="mt-5 text-sm font-bold text-teal underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-heading text-sm font-bold">Full name *</span>
          <input name="name" required maxLength={120} placeholder="Your name" className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5" />
        </label>
        <label className="block">
          <span className="font-heading text-sm font-bold">Email *</span>
          <input name="email" type="email" required maxLength={160} placeholder="you@example.com" className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-heading text-sm font-bold">Organisation</span>
          <input name="organisation" maxLength={160} placeholder="Institution (optional)" className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5" />
        </label>
        <label className="block">
          <span className="font-heading text-sm font-bold">Enquiry type *</span>
          <select name="topic" required className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5 font-semibold" defaultValue="Consultation">
            <option>Consultation</option>
            <option>Collaboration</option>
            <option>Medical education / teaching</option>
            <option>Speaking invitation</option>
            <option>Media</option>
            <option>Book order support</option>
            <option>Other professional enquiry</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="font-heading text-sm font-bold">Message *</span>
        <textarea name="message" required minLength={20} maxLength={5000} rows={6} placeholder="How can we work together? (min 20 characters)" className="mt-2 w-full rounded-2xl border border-navy/15 bg-mist px-5 py-3.5" />
      </label>
      {/* Honeypot anti-spam: must stay empty */}
      <label className="hidden" aria-hidden="true">
        Company website (leave blank)
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="text-xs text-navy/55">
        By submitting, you agree to be contacted about your enquiry. No personal health questions can be answered here.
        Protected by honeypot + rate limiting.
      </p>
      {status === "error" && <p className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-teal px-8 py-4 font-heading text-sm font-bold text-white hover:bg-teal-600 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
