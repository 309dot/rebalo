export default function Home() {
  return (
    <div className="section">
      <h1 style={{ fontSize: "32px", fontWeight: 700 }}>
        Rebalo MVP Dashboard
      </h1>
      <p className="muted">
        리밸런싱 중심 자산관리 서비스 MVP. 포트폴리오 등록, 목표 비중 설정,
        리밸런싱 제안, 알림/리포트 흐름을 빠르게 검증합니다.
      </p>

      <div className="grid-3">
        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ marginBottom: 6, fontSize: 18 }}>포트폴리오/목표</h3>
          <p className="muted" style={{ marginBottom: 12 }}>
            종목/통화/수량 입력, 목표 비중과 허용 밴드 설정, CSV 업로드 포함.
          </p>
          <a className="btn btn-primary" href="/portfolio">
            포트폴리오 관리
          </a>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ marginBottom: 6, fontSize: 18 }}>리밸런싱 제안</h3>
          <p className="muted" style={{ marginBottom: 12 }}>
            현재 vs 목표 비중 비교, 밴드 초과 종목 BUY/SELL 금액과 예상 효과 계산.
          </p>
          <a className="btn btn-primary" href="/rebalance">
            리밸런싱 엔진
          </a>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ marginBottom: 6, fontSize: 18 }}>알림/리포트</h3>
          <p className="muted" style={{ marginBottom: 12 }}>
            리밸런싱 알림, 월간 리포트 요약, PDF 생성/다운로드/이메일 전송 흐름.
          </p>
          <a className="btn btn-primary" href="/reports">
            리포트 & 알림
          </a>
        </div>
      </div>
    </div>
  );
}
