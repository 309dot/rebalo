import { NextResponse } from "next/server";

const auditLog: Array<{
  id: string;
  type: string;
  actor?: string;
  detail?: string;
  ts: number;
}> = [];

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { type = "event", actor, detail } = body;
  const id = crypto.randomUUID();
  const entry = { id, type, actor, detail, ts: Date.now() };
  auditLog.push(entry);
  return NextResponse.json({ ok: true, entry, note: "감사 로그 스텁" });
}

export async function GET() {
  return NextResponse.json({ ok: true, auditLog });
}

