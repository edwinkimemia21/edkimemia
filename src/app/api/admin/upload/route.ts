import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { verifySession } from "@/lib/auth";

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"]);

export async function POST(req: Request) {
  if (!verifySession(req.headers.get("cookie"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof Blob)) return NextResponse.json({ error: "No file." }, { status: 400 });
  const mime = (file as Blob & { type?: string }).type || "application/octet-stream";
  if (!ALLOWED.has(mime)) return NextResponse.json({ error: "Only PNG, JPEG, WEBP, GIF, SVG allowed." }, { status: 400 });
  if (file.size > 5_000_000) return NextResponse.json({ error: "Max 5MB." }, { status: 413 });

  const ext = mime.split("/")[1]?.replace("jpeg", "jpg").replace("svg+xml", "svg") || "bin";
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, name), buf);
  return NextResponse.json({ url: `/uploads/${name}` });
}
