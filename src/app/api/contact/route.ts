import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > MAX_PER_WINDOW;
}

function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  const organisation = String(body.organisation || "").trim().slice(0, 160);
  const topic = String(body.topic || "").trim().slice(0, 80);
  const message = String(body.message || "").trim().slice(0, 5000);

  if (name.length < 2) return NextResponse.json({ error: "Please provide your name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  if (message.length < 20) return NextResponse.json({ error: "Message must be at least 20 characters." }, { status: 400 });

  const record = { at: new Date().toISOString(), ip, name, email, organisation, topic, message };

  // Optional SMTP forwarding if configured
  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    // Intentionally dependency-free: log for MTA pickup; wire your provider here.
    console.log("CONTACT (smtp configured, wire provider):", JSON.stringify(record));
  }

  try {
    const file = path.join(process.cwd(), "data", "messages.json");
    let arr: unknown[] = [];
    try {
      arr = JSON.parse(await fs.readFile(file, "utf-8")) as unknown[];
    } catch {
      arr = [];
    }
    arr.push(record);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(arr, null, 2), "utf-8");
  } catch (e) {
    console.error("contact store failed", e);
  }

  return NextResponse.json({ ok: true });
}
