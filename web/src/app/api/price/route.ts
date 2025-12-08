import { NextResponse } from "next/server";

// 간단한 메모리 캐시 (함수 핸들러 스코프 바깥)
type PricePayload = {
  symbol: string;
  price: number;
  changePercent: string | null;
  raw: unknown;
};

const cache: Record<string, { ts: number; payload: PricePayload }> = {};
const TTL_MS =
  (process.env.PRICE_CACHE_TTL_SECONDS
    ? Number(process.env.PRICE_CACHE_TTL_SECONDS) * 1000
    : 60 * 1000) || 60 * 1000; // 기본 1분 캐시

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol");
  const apiKey = process.env.ALPHAVANTAGE_API_KEY;

  if (!symbol) {
    return NextResponse.json({ error: "symbol is required" }, { status: 400 });
  }
  if (!apiKey) {
    return NextResponse.json({ error: "ALPHAVANTAGE_API_KEY not set" }, { status: 500 });
  }

  const key = symbol.toUpperCase();
  const now = Date.now();
  const cached = cache[key];
  if (cached && now - cached.ts < TTL_MS) {
    return NextResponse.json({ ...cached.payload, cached: true });
  }

  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(
    symbol
  )}&apikey=${apiKey}`;

  const res = await fetch(url);
  if (!res.ok) {
    return NextResponse.json({ error: "price fetch failed" }, { status: 502 });
  }
  const data = await res.json();
  const quote = data["Global Quote"] || {};
  const payload = {
    symbol: key,
    price: Number(quote["05. price"] || 0),
    changePercent: quote["10. change percent"] || null,
    raw: quote,
  };
  cache[key] = { ts: now, payload };

  return NextResponse.json(payload);
}

