"use client";

import { ReactNode } from "react";
import { useAuth } from "@/lib/useAuth";

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, loading, signIn, signOut } = useAuth();

  if (loading) return <p className="muted">인증 상태 확인 중...</p>;

  if (!user) {
    return (
      <div className="card" style={{ padding: 18, display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <h3>로그인이 필요합니다</h3>
          <p className="muted">Google 로그인으로 시작해 포트폴리오를 저장하세요.</p>
        </div>
        <button className="btn btn-primary" onClick={signIn}>
          Google 로그인
        </button>
      </div>
    );
  }

  return (
    <div className="section" style={{ marginTop: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="muted">Signed in as {user.email || user.uid}</div>
        <button className="btn btn-outline" onClick={signOut}>
          로그아웃
        </button>
      </div>
      {children}
    </div>
  );
}

