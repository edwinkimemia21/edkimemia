import { Pool } from "pg";
import type { DbShape } from "./types";

let pool: Pool | null = null;

/** Resolve the Postgres connection string across plain and Neon-prefixed Vercel env names. */
export function resolveDatabaseUrl(): string | null {
  const candidates = [
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.DATABASE_URL_POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.DATABASE_URL_POSTGRES_PRISMA_URL,
    process.env.DATABASE_URL_UNPOOLED,
    process.env.POSTGRES_URL_NON_POOLING,
    process.env.DATABASE_URL_POSTGRES_URL_NON_POOLING,
  ];
  for (const c of candidates) {
    if (c && c.startsWith("postgres")) return c;
  }
  return null;
}

export function hasDatabase(): boolean {
  return Boolean(resolveDatabaseUrl());
}

function getPool(): Pool | null {
  const connectionString = resolveDatabaseUrl();
  if (!connectionString) return null;
  if (!pool) {
    pool = new Pool({
      connectionString,
      ssl: process.env.PGSSL === "disable" ? false : { rejectUnauthorized: false },
    });
  }
  return pool;
}

/**
 * Optional PostgreSQL persistence.
 * Used only when DATABASE_URL is set. Schema is a single key-value table
 * so existing JSON-store deployments migrate without changes.
 *
 * SQL to initialise:
 *   CREATE TABLE IF NOT EXISTS site_store (id TEXT PRIMARY KEY, payload JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW());
 */
export async function loadDbFromPostgres(): Promise<DbShape | null> {
  const p = getPool();
  if (!p) return null;
  await p.query(
    `CREATE TABLE IF NOT EXISTS site_store (id TEXT PRIMARY KEY, payload JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW())`
  );
  const res = await p.query(`SELECT payload FROM site_store WHERE id='content' LIMIT 1`);
  return (res.rows[0]?.payload as DbShape) ?? null;
}

export async function saveDbToPostgres(db: DbShape): Promise<void> {
  const p = getPool();
  if (!p) return;
  await p.query(
    `CREATE TABLE IF NOT EXISTS site_store (id TEXT PRIMARY KEY, payload JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW())`
  );
  await p.query(
    `INSERT INTO site_store (id, payload, updated_at) VALUES ('content', $1, NOW())
     ON CONFLICT (id) DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()`,
    [JSON.stringify(db)]
  );
}

export interface OrderRow {
  id: string;
  book_id: string;
  format: string;
  amount: number;
  phone: string;
  name: string;
  location: string;
  status: string;
  checkout_request_id: string;
  merchant_request_id: string;
  receipt: string | null;
  created_at: string;
  updated_at: string;
}

export async function ensureOrdersTable(): Promise<boolean> {
  const p = getPool();
  if (!p) return false;
  await p.query(
    `CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      book_id TEXT NOT NULL,
      format TEXT NOT NULL,
      amount INTEGER NOT NULL,
      phone TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'initiated',
      checkout_request_id TEXT NOT NULL DEFAULT '',
      merchant_request_id TEXT NOT NULL DEFAULT '',
      receipt TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )`
  );
  await p.query(`CREATE INDEX IF NOT EXISTS idx_orders_checkout ON orders (checkout_request_id)`);
  await p.query(`CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders (phone)`);
  return true;
}

export async function insertOrder(row: {
  id: string;
  bookId: string;
  format: string;
  amount: number;
  phone: string;
  name: string;
  location: string;
  checkoutRequestID: string;
  merchantRequestID: string;
}): Promise<void> {
  const p = getPool();
  if (!p) return;
  await ensureOrdersTable();
  await p.query(
    `INSERT INTO orders (id, book_id, format, amount, phone, name, location, status, checkout_request_id, merchant_request_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,'pending',$8,$9)
     ON CONFLICT (id) DO UPDATE SET status='pending', checkout_request_id=EXCLUDED.checkout_request_id,
       merchant_request_id=EXCLUDED.merchant_request_id, updated_at=NOW()`,
    [row.id, row.bookId, row.format, row.amount, row.phone, row.name, row.location, row.checkoutRequestID, row.merchantRequestID]
  );
}

export async function updateOrderByCheckout(checkoutRequestID: string, status: "paid" | "failed", receipt?: string): Promise<OrderRow | null> {
  const p = getPool();
  if (!p || !checkoutRequestID) return null;
  await ensureOrdersTable();
  // "Paid" always wins: a late success callback (or STK query) must never be
  // overwritten back to "failed" by an earlier/out-of-order result. The
  // receipt is only filled when a later callback finally supplies one.
  const res = await p.query(
    `UPDATE orders
     SET status = CASE WHEN status = 'paid' OR $2 = 'paid' THEN 'paid' ELSE $2 END,
         receipt = COALESCE($3, receipt),
         updated_at = NOW()
     WHERE checkout_request_id = $1 RETURNING *`,
    [checkoutRequestID, status, receipt || null]
  );
  return (res.rows[0] as OrderRow) ?? null;
}

export async function getOrderByCheckout(checkoutRequestID: string): Promise<OrderRow | null> {
  const p = getPool();
  if (!p || !checkoutRequestID) return null;
  const res = await p.query(`SELECT * FROM orders WHERE checkout_request_id=$1 LIMIT 1`, [checkoutRequestID]);
  return (res.rows[0] as OrderRow) ?? null;
}

export async function getOrderById(id: string): Promise<OrderRow | null> {
  const p = getPool();
  if (!p || !id) return null;
  await ensureOrdersTable();
  const res = await p.query(`SELECT * FROM orders WHERE id=$1 LIMIT 1`, [id]);
  return (res.rows[0] as OrderRow) ?? null;
}

export async function listOrders(limit = 100): Promise<OrderRow[]> {
  const p = getPool();
  if (!p) return [];
  await ensureOrdersTable();
  const res = await p.query(`SELECT * FROM orders ORDER BY created_at DESC LIMIT $1`, [limit]);
  return res.rows as OrderRow[];
}

/** Durable softcopy PDF bytes so downloads survive Vercel redeploys (filesystem is ephemeral). */
export async function ensureBookFilesTable(): Promise<boolean> {
  const p = getPool();
  if (!p) return false;
  await p.query(
    `CREATE TABLE IF NOT EXISTS book_files (
      book_id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      mime TEXT NOT NULL,
      data BYTEA NOT NULL,
      size INTEGER NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )`
  );
  return true;
}

export async function saveBookFile(bookId: string, filename: string, mime: string, data: Buffer): Promise<void> {
  const p = getPool();
  if (!p) return;
  await ensureBookFilesTable();
  await p.query(
    `INSERT INTO book_files (book_id, filename, mime, data, size, updated_at)
     VALUES ($1,$2,$3,$4,$5,NOW())
     ON CONFLICT (book_id) DO UPDATE SET filename=EXCLUDED.filename, mime=EXCLUDED.mime,
       data=EXCLUDED.data, size=EXCLUDED.size, updated_at=NOW()`,
    [bookId, filename, mime, data, data.length]
  );
}

export async function getBookFile(bookId: string): Promise<{ filename: string; mime: string; data: Buffer } | null> {
  const p = getPool();
  if (!p || !bookId) return null;
  await ensureBookFilesTable();
  const res = await p.query(`SELECT filename, mime, data FROM book_files WHERE book_id=$1 LIMIT 1`, [bookId]);
  const row = res.rows[0] as { filename: string; mime: string; data: Buffer } | undefined;
  if (!row) return null;
  return { filename: row.filename, mime: row.mime, data: Buffer.from(row.data) };
}
