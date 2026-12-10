import fs from "node:fs/promises";
import path from "node:path";
import type { DbShape } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "db.json");

let memoryCache: DbShape | null = null;
let memoryCacheAt = 0;
const CACHE_TTL_MS = 30_000;

export async function readDb(): Promise<DbShape> {
  if (memoryCache && Date.now() - memoryCacheAt < CACHE_TTL_MS) return memoryCache;
  // Prefer Postgres when configured (Vercel + Neon) so admin edits are live.
  // Fall back to the local JSON snapshot (build time / local dev).
  try {
    const { hasDatabase, loadDbFromPostgres } = await import("./postgres");
    if (hasDatabase()) {
      const fromDb = await loadDbFromPostgres();
      if (fromDb) {
        memoryCache = fromDb;
        memoryCacheAt = Date.now();
        return memoryCache!;
      }
    }
  } catch {
    // fall through to file
  }
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  memoryCache = JSON.parse(raw) as DbShape;
  memoryCacheAt = Date.now();
  return memoryCache!;
}

export function invalidateDbCache(): void {
  memoryCache = null;
  memoryCacheAt = 0;
}

export async function writeDb(db: DbShape): Promise<void> {
  memoryCache = db;
  memoryCacheAt = Date.now();
  // If Postgres is configured, prefer it when available; otherwise JSON file.
  // The pg persistence layer is intentionally lazy so the default install needs no DB.
  try {
    const { hasDatabase, saveDbToPostgres } = await import("./postgres");
    if (hasDatabase()) {
      try {
        await saveDbToPostgres(db);
      } catch {
        // fall back to file
      }
    }
  } catch {
    // ignore
  }
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Vercel filesystem is read-only at runtime — Postgres is the source of truth.
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
