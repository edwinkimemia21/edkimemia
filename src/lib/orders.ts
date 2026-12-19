import fs from "node:fs/promises";
import path from "node:path";
import type { OrderRow } from "./postgres";

/**
 * Single access point for M-Pesa orders.
 *
 * Postgres is the source of truth when DATABASE_URL is configured
 * (durable on Vercel); the JSON file in data/orders.json is the local-dev
 * fallback. Writes go to both, best-effort — the file write never fails a
 * payment on Vercel's ephemeral filesystem.
 *
 * Status rule everywhere: "paid" always wins. A success that arrives late
 * (callback after an STK-query "failed", or vice versa) must never flip a
 * paid order back.
 */
export interface OrderRecord {
  id: string;
  bookId: string;
  bookTitle?: string;
  format: string;
  amount: number;
  phone: string;
  name: string;
  location: string;
  status: string;
  checkoutRequestID: string;
  merchantRequestID: string;
  receipt: string | null;
  createdAt: string;
}

const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

type FileOrder = Record<string, unknown>;

function normaliseFileOrder(o: FileOrder): OrderRecord {
  return {
    id: String(o.id || ""),
    bookId: String(o.bookId || ""),
    bookTitle: o.bookTitle ? String(o.bookTitle) : undefined,
    format: String(o.format || "soft"),
    amount: Number(o.amount || 0),
    phone: String(o.phone || ""),
    name: String(o.name || ""),
    location: String(o.location || ""),
    status: String(o.status || "initiated"),
    checkoutRequestID: String(o.checkoutRequestID || ""),
    merchantRequestID: String(o.merchantRequestID || ""),
    receipt: o.receipt ? String(o.receipt) : null,
    createdAt: String(o.at || o.createdAt || ""),
  };
}

function normaliseRow(row: OrderRow): OrderRecord {
  return {
    id: row.id,
    bookId: row.book_id,
    bookTitle: undefined, // Postgres orders table has no title column; resolve via the book record.
    format: row.format,
    amount: Number(row.amount),
    phone: row.phone,
    name: row.name || "",
    location: row.location || "",
    status: row.status,
    checkoutRequestID: row.checkout_request_id || "",
    merchantRequestID: row.merchant_request_id || "",
    receipt: row.receipt || null,
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : "",
  };
}

export async function readOrdersFile(): Promise<FileOrder[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(ORDERS_FILE, "utf-8")) as unknown;
    return Array.isArray(parsed) ? (parsed as FileOrder[]) : [];
  } catch {
    return [];
  }
}

async function writeOrdersFileBestEffort(orders: FileOrder[]): Promise<void> {
  try {
    await fs.mkdir(path.dirname(ORDERS_FILE), { recursive: true });
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  } catch {
    // Vercel filesystem is ephemeral/read-only — Postgres is the durable store.
  }
}

/** Append a newly initiated order to the JSON fallback store (best-effort). */
export async function appendOrderToFile(order: Record<string, unknown>): Promise<void> {
  const orders = await readOrdersFile();
  orders.push(order);
  await writeOrdersFileBestEffort(orders);
}

async function postgresOrder(
  lookup: (pg: typeof import("./postgres")) => Promise<OrderRow | null>
): Promise<OrderRecord | null> {
  try {
    const pg = await import("./postgres");
    if (!pg.hasDatabase()) return null;
    await pg.ensureOrdersTable().catch(() => false);
    const row = await lookup(pg);
    return row ? normaliseRow(row) : null;
  } catch {
    return null;
  }
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  if (!id) return null;
  const fromDb = await postgresOrder((pg) => pg.getOrderById(id));
  if (fromDb) return fromDb;
  const orders = await readOrdersFile();
  const found = orders.find((o) => String(o.id) === id);
  return found ? normaliseFileOrder(found) : null;
}

export async function getOrderByCheckoutId(checkoutRequestID: string): Promise<OrderRecord | null> {
  if (!checkoutRequestID) return null;
  const fromDb = await postgresOrder((pg) => pg.getOrderByCheckout(checkoutRequestID));
  if (fromDb) return fromDb;
  const orders = await readOrdersFile();
  const found = orders.find((o) => String(o.checkoutRequestID || "") === checkoutRequestID);
  return found ? normaliseFileOrder(found) : null;
}

/**
 * Record a payment outcome (from the Daraja callback or the STK query).
 * Updates Postgres and the JSON fallback; "paid" is sticky in both.
 * Returns the freshest known record of the order, if any.
 */
export async function updateOrderByCheckout(
  checkoutRequestID: string,
  status: "paid" | "failed",
  receipt?: string
): Promise<OrderRecord | null> {
  if (!checkoutRequestID) return null;

  const now = new Date().toISOString();
  let updated: OrderRecord | null = null;

  try {
    const pg = await import("./postgres");
    if (pg.hasDatabase()) {
      const row = await pg.updateOrderByCheckout(checkoutRequestID, status, receipt);
      if (row) updated = normaliseRow(row);
    }
  } catch (e) {
    console.warn("Order Postgres update failed:", e);
  }

  try {
    const orders = await readOrdersFile();
    const idx = orders.findIndex((o) => String(o.checkoutRequestID || "") === checkoutRequestID);
    if (idx >= 0) {
      const existing = orders[idx];
      const isPaid = String(existing.status) === "paid" || status === "paid";
      orders[idx] = {
        ...existing,
        status: isPaid ? "paid" : status,
        receipt: receipt || (existing.receipt ? String(existing.receipt) : undefined),
        callbackAt: now,
      };
      await writeOrdersFileBestEffort(orders);
      if (!updated) updated = normaliseFileOrder(orders[idx]);
    }
  } catch (e) {
    console.warn("Order file update failed:", e);
  }

  return updated;
}
