import { NextResponse } from "next/server";

// 단순 메모리 큐 스텁 (실서비스는 DB/큐 사용)
const alerts: Array<{
  id: string;
  symbol: string;
  threshold: number;
  direction: "above" | "below";
  email?: string;
  pushToken?: string;
  createdAt: number;
}> = [];

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { symbol, threshold, direction = "above", email, pushToken } = body;
  if (!symbol || typeof threshold !== "number") {
    return NextResponse.json({ error: "symbol and numeric threshold required" }, { status: 400 });
  }
  const id = crypto.randomUUID();
  alerts.push({
    id,
    symbol: String(symbol).toUpperCase(),
    threshold,
    direction,
    email,
    pushToken,
    createdAt: Date.now(),
  });
  return NextResponse.json({ ok: true, id });
}

export async function GET() {
  return NextResponse.json({ alerts, count: alerts.length });
}

