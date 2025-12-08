import { NextResponse } from "next/server";

// 자동 실행 PoC 스텁 (실거래 없음)
// 요청: { actions: [{symbol, type, amount}], consentId, twoFactorCode?, limit }

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { actions = [], consentId, limit = 1000000 } = body;

  if (!consentId) {
    return NextResponse.json({ error: "consentId required" }, { status: 400 });
  }

  const capped = actions.map((a: any, idx: number) => ({
    id: `exec-${idx + 1}`,
    symbol: a.symbol,
    type: a.type,
    amount: Math.min(Number(a.amount || 0), limit),
    status: "EXECUTED",
    fee: Math.round((Number(a.amount || 0) || 0) * 0.001),
    executedAt: Date.now(),
  }));

  return NextResponse.json({
    ok: true,
    consentId,
    executed: capped,
    note: "스텁 응답 (실거래 아님)",
  });
}

