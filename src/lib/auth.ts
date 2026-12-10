import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "edk_admin";

function getSecret(): string {
  return process.env.ADMIN_SECRET || "dev-secret-change-in-production-1234567890";
}

export function signSession(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createSessionToken(): { value: string; signature: string } {
  const value = `${Date.now()}.${Math.random().toString(36).slice(2)}`;
  return { value, signature: signSession(value) };
}

export function verifySession(cookieHeader: string | null): boolean {
  if (!cookieHeader) return false;
  const match = cookieHeader.match(/edk_admin=([^;]+)/);
  if (!match) return false;
  try {
    const decoded = decodeURIComponent(match[1]);
    const parsed = JSON.parse(Buffer.from(decoded, "base64").toString("utf-8")) as {
      v: string;
      s: string;
    };
    if (!parsed?.v || !parsed?.s) return false;
    // expire after 7 days
    const ts = Number(parsed.v.split(".")[0]);
    if (!Number.isFinite(ts) || Date.now() - ts > 7 * 24 * 3600 * 1000) return false;
    const expected = signSession(parsed.v);
    const a = Buffer.from(expected);
    const b = Buffer.from(parsed.s);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function buildSessionCookie(): string {
  const { value, signature } = createSessionToken();
  const encoded = encodeURIComponent(Buffer.from(JSON.stringify({ v: value, s: signature })).toString("base64"));
  return `${COOKIE}=${encoded}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7 * 24 * 3600}; ${
    process.env.NODE_ENV === "production" ? "Secure;" : ""
  }`;
}

export function destroySessionCookie(): string {
  return `${COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`;
}

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "change-me-to-a-strong-password";
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  // timing-safe compare only when lengths match
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Email + password check. When ADMIN_EMAIL is set, the email must match
 * (case-insensitive); otherwise any email is accepted for backward
 * compatibility with password-only logins.
 */
export function checkCredentials(email: string, password: string): boolean {
  const requiredEmail = getAdminEmail();
  if (requiredEmail && email.trim().toLowerCase() !== requiredEmail) return false;
  return checkPassword(password);
}
