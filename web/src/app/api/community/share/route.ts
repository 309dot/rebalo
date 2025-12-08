import { NextResponse } from "next/server";

// 리포트 공유/코멘트 스텁
const shares: Array<{ id: string; url: string; comments: string[] }> = [];

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { reportId = "report", comment } = body;
  const id = crypto.randomUUID();
  const url = `https://rebalo.example/share/${id}`;
  const entry = { id, url, comments: comment ? [comment] : [] };
  shares.push(entry);
  return NextResponse.json({ ok: true, ...entry, note: "공유 스텁" });
}

export async function GET() {
  return NextResponse.json({ ok: true, shares });
}

