/**
 * M-Pesa Daraja API (STK push / M-Pesa Express) integration.
 * Required env: MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_PASSKEY,
 * MPESA_SHORTCODE (Store / head-office number, e.g. 7837109),
 * MPESA_ENV=sandbox|production,
 * MPESA_CALLBACK_URL (public HTTPS URL, e.g. https://edkimemia.co.ke/api/mpesa/callback).
 * Optional: MPESA_TILL (e.g. 1781595). When set, STK uses
 * TransactionType=CustomerBuyGoodsOnline with PartyB=till.
 * Without it, uses CustomerPayBillOnline with PartyB=shortcode.
 */

function getEnv(): string {
  return process.env.MPESA_ENV === "production" ? "production" : "sandbox";
}

function getBase(): string {
  return getEnv() === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";
}

export function mpesaConfigured(): boolean {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
      process.env.MPESA_CONSUMER_SECRET &&
      process.env.MPESA_PASSKEY &&
      process.env.MPESA_SHORTCODE &&
      process.env.MPESA_CALLBACK_URL
  );
}

export function getMpesaConfig() {
  const shortcode = (process.env.MPESA_SHORTCODE || "").trim();
  const till = (process.env.MPESA_TILL || "").trim();
  const useTill = till.length > 0;
  return {
    env: getEnv(),
    shortcode,
    till: useTill ? till : undefined,
    transactionType: useTill ? "CustomerBuyGoodsOnline" : "CustomerPayBillOnline",
    partyB: useTill ? till : shortcode,
    callbackUrl: process.env.MPESA_CALLBACK_URL,
  };
}

let tokenCache: { token: string; exp: number } | null = null;

export async function getAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.exp) return tokenCache.token;
  const key = process.env.MPESA_CONSUMER_KEY!;
  const secret = process.env.MPESA_CONSUMER_SECRET!;
  const creds = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${getBase()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${creds}` },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`M-Pesa auth failed (${res.status}): ${text.slice(0, 200)}`);
  }
  const json = (await res.json()) as { access_token: string; expires_in: string };
  if (!json.access_token) throw new Error("M-Pesa auth failed: no access_token");
  tokenCache = { token: json.access_token, exp: Date.now() + (Number(json.expires_in) - 60) * 1000 };
  return tokenCache.token;
}

function timestamp(): string {
  // Safaricom expects EAT (UTC+3) as YYYYMMDDHHmmss. Vercel runs on UTC, so shift.
  const eat = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${eat.getUTCFullYear()}${p(eat.getUTCMonth() + 1)}${p(eat.getUTCDate())}${p(eat.getUTCHours())}${p(eat.getUTCMinutes())}${p(eat.getUTCSeconds())}`;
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
  if (!Number.isFinite(req.amount) || Math.round(req.amount) < 1) {
    throw new Error("Invalid amount.");
  }
  const token = await getAccessToken();
  const cfg = getMpesaConfig();
  const passkey = process.env.MPESA_PASSKEY!;
  const ts = timestamp();
  const password = Buffer.from(`${cfg.shortcode}${passkey}${ts}`).toString("base64");

  const res = await fetch(`${getBase()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: cfg.shortcode,
      Password: password,
      Timestamp: ts,
      TransactionType: cfg.transactionType,
      Amount: Math.round(req.amount),
      PartyA: req.phone,
      PartyB: cfg.partyB,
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
