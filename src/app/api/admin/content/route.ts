import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import { verifySession } from "@/lib/auth";
import type { DbShape } from "@/lib/types";

function authed(req: Request): boolean {
  return verifySession(req.headers.get("cookie"));
}

export async function GET(req: Request) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  return NextResponse.json(db);
}

export async function PUT(req: Request) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: DbShape;
  try {
    body = (await req.json()) as DbShape;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!body || !Array.isArray(body.articles) || !Array.isArray(body.publications) || !Array.isArray(body.books)) {
    return NextResponse.json({ error: "Invalid content shape." }, { status: 400 });
  }
  // Basic sanitisation: cap sizes
  const json = JSON.stringify(body);
  if (json.length > 2_000_000) {
    return NextResponse.json({ error: "Content too large." }, { status: 413 });
  }
  await writeDb(body);
  return NextResponse.json({ ok: true });
}
