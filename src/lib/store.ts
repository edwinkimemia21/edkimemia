import fs from "node:fs/promises";
import path from "node:path";
import type { DbShape } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "db.json");

let memoryCache: DbShape | null = null;

export async function readDb(): Promise<DbShape> {
  if (memoryCache) return memoryCache;
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  memoryCache = JSON.parse(raw) as DbShape;
  return memoryCache!;
}

export async function writeDb(db: DbShape): Promise<void> {
  memoryCache = db;
  // If Postgres is configured, prefer it when available; otherwise JSON file.
  // The pg persistence layer is intentionally lazy so the default install needs no DB.
  if (process.env.DATABASE_URL) {
    try {
      const { saveDbToPostgres } = await import("./postgres");
      await saveDbToPostgres(db);
    } catch {
      // fall back to file
    }
  }
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
