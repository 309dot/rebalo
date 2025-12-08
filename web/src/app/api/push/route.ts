import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { token, title = "Rebalo 알림", body: message = "리밸런싱 알림", data } = body;
  const serverKey = process.env.FCM_SERVER_KEY;

  if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });
  if (!serverKey) return NextResponse.json({ error: "FCM_SERVER_KEY not set" }, { status: 500 });

  const res = await fetch("https://fcm.googleapis.com/fcm/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `key=${serverKey}`,
    },
    body: JSON.stringify({
      to: token,
      notification: { title, body: message },
      data,
    }),
  });

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    return NextResponse.json({ error: "fcm failed", result }, { status: 502 });
  }
  return NextResponse.json({ ok: true, result });
}

