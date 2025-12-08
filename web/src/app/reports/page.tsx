"use client";

import { useState } from "react";

const sampleReport = {
  month: "2025-11",
  summary: "총 자산 2.8M KRW, 리밸런싱 효과 +2.1% 추정, 목표 달성도 32%",
  actions: ["NVDA 12만원 매도", "QQQ 8만원 매수", "GOOGL 4만원 매수"],
};

export default function ReportsPage() {
  const [status, setStatus] = useState<string | null>(null);

  const handleDownload = () => {
    setStatus("PDF 생성은 로컬에서 시뮬레이션됩니다. (실제 생성/워터마크/이메일 연동 필요)");
  };

  const handleSendEmail = () => {
    setStatus("이메일 발송 API 연동 필요 (SendGrid 등). 현재는 시뮬레이션 모드입니다.");
  };

  return (
    <div className="section">
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>알림 & 리포트</h1>
      <p className="muted">리밸런싱 알림, 월간 리포트 PDF 생성/다운로드/이메일 전송 흐름을 검증합니다.</p>

      <div className="card" style={{ padding: 18 }}>
        <h3>월간 리포트 요약</h3>
        <p className="muted">{sampleReport.month} · {sampleReport.summary}</p>
        <ul>
          {sampleReport.actions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>

        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <button className="btn btn-primary" onClick={handleDownload}>
            PDF 다운로드 (워터마크)
          </button>
          <button className="btn btn-outline" onClick={handleSendEmail}>
            이메일 전송 (수동)
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 18 }}>
        <h3>알림 설정 (기본)</h3>
        <p className="muted">리밸런싱 발생 시 이메일/웹푸시 중 한 가지 채널을 선택합니다.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <label>
            <input type="radio" name="channel" defaultChecked /> 이메일
          </label>
          <label>
            <input type="radio" name="channel" /> 웹푸시
          </label>
        </div>
      </div>

      {status && <p className="muted">{status}</p>}
    </div>
  );
}

