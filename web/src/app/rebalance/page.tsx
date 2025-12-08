"use client";

import { useEffect, useMemo, useState } from "react";
import { rebalancePortfolio } from "@/lib/rebalance";
import { PortfolioInput } from "@/lib/types";
import { useAuth } from "@/lib/useAuth";
import { fetchPortfolio, saveRebalanceActions } from "@/lib/firestore";
import { AuthGate } from "@/components/AuthGate";

const sample: PortfolioInput = {
  positions: [
    { symbol: "NVDA", name: "Nvidia", market: "US", currency: "USD", quantity: 1, averagePrice: 140, currentPrice: 145 },
    { symbol: "QQQ", name: "QQQ", market: "US", currency: "USD", quantity: 0.3, averagePrice: 500, currentPrice: 505 },
    { symbol: "KODEX200", name: "KODEX200", market: "KR", currency: "KRW", quantity: 10, averagePrice: 32000, currentPrice: 32500 },
  ],
  targets: [
    { symbol: "NVDA", targetPercent: 19 },
    { symbol: "QQQ", targetPercent: 16 },
    { symbol: "KODEX200", targetPercent: 25 },
  ],
};

export default function RebalancePage() {
  const { user } = useAuth();
  const [band, setBand] = useState(5);
  const [portfolio, setPortfolio] = useState<PortfolioInput | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    fetchPortfolio(user.uid).then((data) => {
      if (data) setPortfolio(data);
    });
  }, [user]);

  const result = useMemo(() => rebalancePortfolio(portfolio || sample, band), [portfolio, band]);

  const saveActions = async () => {
    if (!user || !result) {
      setStatus("로그인 후 저장할 수 있습니다.");
      return;
    }
    await saveRebalanceActions(user.uid, result.actions);
    setStatus("리밸런싱 액션을 기록했습니다.");
  };

  return (
    <div className="section">
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>리밸런싱 엔진</h1>
      <p className="muted">현재 vs 목표 비중을 비교하고 BUY/SELL 금액을 제안합니다.</p>

      <AuthGate>
        <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
          <label className="muted">허용 밴드(±%p)</label>
          <input
            type="number"
            min={0}
            max={20}
            value={band}
            onChange={(e) => setBand(Number(e.target.value))}
            style={{ padding: 8, width: 80, borderRadius: 8, border: "1px solid #243256" }}
          />
          <span className="muted">샘플 데이터 기반 계산 (실서비스 연동 필요)</span>
        </div>

        {result ? (
          <div className="section" style={{ marginTop: 0 }}>
            <div className="grid-3">
              <div className="card" style={{ padding: 12 }}>
                <div className="muted">예상 추가 효과</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>~{result.expectedBenefitPercent}%/yr</div>
              </div>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted">목표 달성도</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{result.achievementRate}%</div>
              </div>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted">예상 수수료</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>
                  {result.totalFees?.toLocaleString() ?? 0}
                </div>
              </div>
              <div className="card" style={{ padding: 12 }}>
                <div className="muted">조치 수</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{result.actions.length}건</div>
              </div>
            </div>

            <div className="section" style={{ marginTop: 8 }}>
              <h3>액션 플랜</h3>
              <div className="grid-3">
                {result.actions.map((a, idx) => (
                  <div key={idx} className="card" style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                      <span>
                        #{a.step ?? idx + 1} {a.type} {a.symbol}
                      </span>
                      <span className="muted">{a.fee ? `수수료~${Math.round(a.fee)}` : ""}</span>
                    </div>
                    <div className="muted" style={{ marginBottom: 8 }}>
                      {a.reason}
                    </div>
                    <div style={{ marginTop: 4, fontWeight: 600 }}>{a.amount.toLocaleString()} 금액</div>
                    {a.targetAppLink ? (
                      <a className="btn btn-outline" href={a.targetAppLink} target="_blank" rel="noreferrer" style={{ marginTop: 8 }}>
                        증권사 앱 열기
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={saveActions}>
                액션 기록 저장
              </button>
            </div>
          </div>
        ) : (
          <p className="muted">밴드 내에 있어 리밸런싱이 필요하지 않습니다.</p>
        )}
        </div>

        {status && <p className="muted">{status}</p>}
      </AuthGate>
    </div>
  );
}

