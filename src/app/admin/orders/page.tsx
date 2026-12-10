"use client";

import { useEffect, useState } from "react";

type Order = {
  id: string;
  book_id?: string;
  bookId?: string;
  bookTitle?: string;
  format: string;
  amount: number;
  phone: string;
  name?: string;
  location?: string;
  status: string;
  receipt?: string | null;
  checkout_request_id?: string;
  checkoutRequestID?: string;
  created_at?: string;
  at?: string;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/admin/orders")
      .then(async (r) => {
        if (!r.ok) throw new Error("Failed to load orders.");
        const j = await r.json();
        setOrders(j.orders || []);
      })
      .catch((e) => setErr(e instanceof Error ? e.message : "Failed to load."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-navy/60">Loading orders…</p>;
  if (err) return <p className="text-sm text-red-700" role="alert">{err}</p>;

  return (
    <div>
      <h2 className="font-heading text-xl font-bold">M-Pesa orders</h2>
      <p className="text-sm text-navy/60">{orders.length} orders · paid softcopy orders unlock the PDF download for the buyer.</p>
      {orders.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-mist p-5 text-sm text-navy/60">No orders yet. They appear here after a customer starts an M-Pesa checkout.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-navy/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-mist text-xs uppercase tracking-wide text-navy/60">
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Book</th>
                <th className="px-4 py-3">Format</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-navy/10">
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                      o.status === "paid" ? "bg-teal-50 text-teal-700 border border-teal-200"
                      : o.status === "failed" ? "bg-red-50 text-red-700 border border-red-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}>{o.status}</span>
                  </td>
                  <td className="px-4 py-3 font-bold">{o.bookTitle || o.book_id}</td>
                  <td className="px-4 py-3">{o.format}</td>
                  <td className="px-4 py-3">KSh {Number(o.amount || 0).toLocaleString()}</td>
                  <td className="px-4 py-3">{o.phone}</td>
                  <td className="px-4 py-3 text-navy/60">{o.receipt || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
