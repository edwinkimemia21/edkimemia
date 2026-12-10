import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { verifySession } from "@/lib/auth";

export async function GET(req: Request) {
  if (!verifySession(req.headers.get("cookie"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { hasDatabase, listOrders } = await import("@/lib/postgres");
    if (hasDatabase()) {
      const rows = await listOrders(200);
      return NextResponse.json({ orders: rows });
    }
  } catch {
    // fall through
  }
  try {
    const orders = JSON.parse(
      await fs.readFile(path.join(process.cwd(), "data", "orders.json"), "utf-8")
    ) as Record<string, unknown>[];
    return NextResponse.json({ orders: orders.slice().reverse().slice(0, 200) });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}
