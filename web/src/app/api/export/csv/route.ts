import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const rows: Array<Record<string, unknown>> = body.rows || [];
  if (!rows.length) {
    return NextResponse.json({ error: "rows required" }, { status: 400 });
  }

  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")].concat(
    rows.map((r) =>
      headers
        .map((h) => {
          const v = r[h];
          if (v === undefined || v === null) return "";
          const s = String(v).replace(/"/g, '""');
          return `"${s}"`;
        })
        .join(",")
    )
  );
  const csv = lines.join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="export.csv"',
    },
  });
}

