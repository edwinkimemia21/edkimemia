/**
 * M-Pesa Daraja API (STK push / C2B) integration.
 * Required env: MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_PASSKEY,
 * MPESA_SHORTCODE (BusinessShortCode), MPESA_ENV=sandbox|production,
 * MPESA_CALLBACK_URL (public HTTPS URL for transaction callbacks).
 * Without these, payment endpoints return a clear "not configured" error
 * and orders are recorded as pending manual confirmation.
 */

const ENV = process.env.MPESA_ENV === "production" ? "production" : "sandbox";
const BASE = ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

export function mpesaConfigured(): boolean {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
      process.env.MPESA_CONSUMER_SECRET &&
      process.env.MPESA_PASSKEY &&
      process.env.MPESA_SHORTCODE &&
      process.env.MPESA_CALLBACK_URL
  );
}

let tokenCache: { token: string; exp: number } | null = null;

export async function getAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.exp) return tokenCache.token;
  const key = process.env.MPESA_CONSUMER_KEY!;
  const secret = process.env.MPESA_CONSUMER_SECRET!;
  const creds = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${creds}` },
  });
  if (!res.ok) throw new Error(`M-Pesa auth failed (${res.status})`);
  const json = (await res.json()) as { access_token: string; expires_in: string };
  tokenCache = { token: json.access_token, exp: Date.now() + (Number(json.expires_in) - 60) * 1000 };
  return tokenCache.token;
}

function timestamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

/** Normalise Kenyan MSISDN to 2547XXXXXXXX / 2541XXXXXXXX. Returns null if invalid. */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/[^\d]/g, "");
  const m = digits.match(/^(?:\+?254|0)([17]\d{8})$/);
  if (m) return `254${m[1]}`;
  if (/^254[17]\d{8}$/.test(digits)) return digits;
  return null;
}

export interface StkRequest {
  phone: string;
  amount: number;
  accountRef: string;
  description: string;
}

export async function initiateStkPush(req: StkRequest) {
  const token = await getAccessToken();
  const shortcode = process.env.MPESA_SHORTCODE!;
  const passkey = process.env.MPESA_PASSKEY!;
  const ts = timestamp();
  const password = Buffer.from(`${shortcode}${passkey}${ts}`).toString("base64");

  const res = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: ts,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(req.amount),
      PartyA: req.phone,
      PartyB: shortcode,
      PhoneNumber: req.phone,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: req.accountRef.slice(0, 20),
      TransactionDesc: req.description.slice(0, 20),
    }),
  });
  const json = (await res.json()) as Record<string, unknown>;
  if (!res.ok || json.ResponseCode !== "0") {
    throw new Error(String(json.ResponseDescription || json.errorMessage || `STK push failed (${res.status})`));
  }
  return json as {
    MerchantRequestID: string;
    CheckoutRequestID: string;
    ResponseDescription: string;
  };
}
