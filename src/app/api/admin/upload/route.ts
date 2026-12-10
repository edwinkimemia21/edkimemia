import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { verifySession } from "@/lib/auth";

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"]);
const PDF = "application/pdf";
// NOTE: Vercel serverless requests cap bodies at ~4.5MB on Hobby. Keep PDFs
// compressed; larger files should be linked externally instead.
const MAX_IMAGE = 5_000_000;
const MAX_PDF = 20_000_000;

export async function POST(req: Request) {
  if (!verifySession(req.headers.get("cookie"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const form = await req.formData();
  const file = form.get("file");
  const bookId = String(form.get("bookId") || "");
  if (!(file instanceof Blob)) return NextResponse.json({ error: "No file." }, { status: 400 });
  const mime = (file as Blob & { type?: string }).type || "application/octet-stream";
  const isPdf = mime === PDF;
  if (!isPdf && !ALLOWED.has(mime)) {
    return NextResponse.json({ error: "Only PNG, JPEG, WEBP, GIF, SVG or PDF allowed." }, { status: 400 });
  }
  if (file.size > (isPdf ? MAX_PDF : MAX_IMAGE)) {
    return NextResponse.json({ error: isPdf ? "PDF too large (max 20MB; keep under 4MB for Vercel)." : "Max 5MB." }, { status: 413 });
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const safeBase = (bookId || "file").toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 40) || "file";
  const ext = isPdf ? "pdf" : mime.split("/")[1]?.replace("jpeg", "jpg").replace("svg+xml", "svg") || "bin";
  const name = isPdf && bookId
    ? `${safeBase}-${Date.now().toString(36)}.${ext}`
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const url = `/uploads/${name}`;

  if (isPdf) {
    // Durable storage: Postgres BYTEA survives Vercel redeploys (filesystem does not).
    try {
      const { saveBookFile } = await import("@/lib/postgres");
      await saveBookFile(bookId || `pdf-${Date.now()}`, (file as File).name || name, mime, buf);
    } catch (e) {
      console.warn("PDF Postgres save failed:", e);
    }
  }

  // Best-effort static file (works for local dev; ephemeral on Vercel).
  try {
    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), buf);
  } catch (e) {
    if (!isPdf) throw e;
    console.warn("PDF static write skipped:", e);
  }
  return NextResponse.json({ url, stored: isPdf });
}
