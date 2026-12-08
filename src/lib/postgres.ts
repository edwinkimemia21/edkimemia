import { Pool } from "pg";
import type { DbShape } from "./types";

let pool: Pool | null = null;

function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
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
