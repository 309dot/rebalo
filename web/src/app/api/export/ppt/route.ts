import { NextResponse } from "next/server";

// PPT/브랜딩/다국어 내보내기 스텁
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { locale = "ko", brandColor = "#3aa8ff", logoUrl, title = "Rebalo Pro Report" } = body;

  return NextResponse.json({
    ok: true,
    locale,
    brandColor,
    logoUrl,
    title,
    message: "PPT 생성 스텁 - 실제 파일 생성은 구현 필요",
  });
}

