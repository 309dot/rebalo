import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { provider = "DRIVE", path = "/rebalo/exports", filename = "file.dat" } = body;

  // 실제 백업 연동 시 provider별 OAuth/SDK를 사용해야 함.
  // 여기서는 스텁 응답만 반환.
  return NextResponse.json({
    ok: true,
    provider,
    path,
    filename,
    message: "백업 스텁 - 실제 업로드는 구현 필요",
  });
}

