import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { profile = "balanced", goal = "성장", notes } = body;

  // 실제 Claude/OpenAI 연동 시 이 부분에서 API 호출
  // 여기서는 스텁 응답을 반환
  const suggestion = {
    profile,
    goal,
    targetRatios: [
      { symbol: "QQQ", targetPercent: 25 },
      { symbol: "NVDA", targetPercent: 20 },
      { symbol: "VOO", targetPercent: 20 },
      { symbol: "BND", targetPercent: 15 },
      { symbol: "CASH", targetPercent: 20 },
    ],
    riskNotes: [
      "테크 비중이 높으므로 변동성 주의",
      "달러 비중 70%로 환율 리스크 존재",
    ],
    newsSummary: "주요 거시 이벤트 없음 (스텁)",
    raw: { notes },
  };

  return NextResponse.json({ ok: true, suggestion });
}

