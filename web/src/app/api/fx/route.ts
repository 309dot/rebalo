import { NextResponse } from "next/server";

type FxPayload = {
  base: string;
  quote: string;
  rate: number;
  ts: number;
};

const cache: Record<string, FxPayload> = {};
const TTL_MS =
  (process.env.FX_CACHE_TTL_SECONDS
    ? Number(process.env.FX_CACHE_TTL_SECONDS) * 1000
    : 60 * 1000) || 60 * 1000;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const base = (searchParams.get("base") || "USD").toUpperCase();
  const quote = (searchParams.get("quote") || "KRW").toUpperCase();
  const key = `${base}_${quote}`;
  const now = Date.now();

  const cached = cache[key];
  if (cached && now - cached.ts < TTL_MS) {
    return NextResponse.json({ ...cached, cached: true });
  }

  // 실제 환율 API 연동 시 여기에서 호출
  // 스텁: USD/KRW 1350, 변동 ±5원 랜덤
  const baseRate = base === "USD" && quote === "KRW" ? 1350 : 1;
  const jitter = Math.random() * 10 - 5;
  const rate = Number((baseRate + jitter).toFixed(2));

  const payload: FxPayload = { base, quote, rate, ts: now };
  cache[key] = payload;

  return NextResponse.json(payload);
}

