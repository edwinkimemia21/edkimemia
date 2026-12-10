import { NextResponse } from "next/server";
import { checkCredentials, buildSessionCookie, destroySessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  let password = "";
  let email = "";
  try {
    const body = await req.json();
    password = String(body.password || "");
    email = String(body.email || "");
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!password || !checkCredentials(email, password)) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", buildSessionCookie());
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", destroySessionCookie());
  return res;
}
