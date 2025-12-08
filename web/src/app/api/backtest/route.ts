import { NextResponse } from "next/server";

// 백테스트/시뮬레이션 스텁
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { strategy = "band-5%", durationMonths = 12 } = body;

  const result = {
    strategy,
    durationMonths,
    cagr: 0.18,
    maxDrawdown: -0.12,
    trades: 24,
    vsBenchmark: "+3.5%p",
    timeline: [
      { month: 0, value: 100 },
      { month: durationMonths, value: 118 },
    ],
  };

  return NextResponse.json({ ok: true, result, note: "스텁 결과 (실데이터 아님)" });
}

