import { NextResponse } from "next/server";

// 세금 계산 스텁 (US/KR 단순 룰 예시)

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { country = "US", holdingDays = 0, profit = 0 } = body;

  let rate = 0.15; // 기본 15%
  if (country === "KR") {
    rate = holdingDays >= 365 ? 0.15 : 0.22; // 단순 가정
  } else if (country === "US") {
    rate = holdingDays >= 365 ? 0.15 : 0.22; // 장기/단기 단순화
  }

  const tax = Math.max(0, profit * rate);
  const afterTax = profit - tax;

  return NextResponse.json({
    ok: true,
    country,
    holdingDays,
    profit,
    rate,
    tax: Math.round(tax),
    afterTax: Math.round(afterTax),
    note: "스텁 계산 (실제 세법 아님)",
  });
}

