"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "@/lib/useAuth";
import { saveTransaction, saveCashDeposit } from "@/lib/firestore";
import { AuthGate } from "@/components/AuthGate";
import { Transaction, CashDeposit, Currency } from "@/lib/types";

export default function TransactionsPage() {
  const { user } = useAuth();
  const [message, setMessage] = useState<string | null>(null);

  const txForm = useForm<{
    symbol: string;
    type: "BUY" | "SELL";
    amount: number;
    quantity: number;
    price: number;
    currency: "USD" | "KRW";
    note: string;
  }>({
    defaultValues: {
      symbol: "QQQ",
      type: "BUY",
      amount: 100000,
      quantity: 0.2,
      price: 500,
      currency: "USD",
      note: "",
    },
  });

  const cashForm = useForm<{
    currency: Currency;
    amount: number;
    exchangeRate?: number;
    type: "DEPOSIT" | "WITHDRAWAL";
  }>({
    defaultValues: {
      currency: "KRW",
      amount: 100000,
      exchangeRate: 0,
      type: "DEPOSIT",
    },
  });

  const submitTx = async (values: {
    symbol: string;
    type: "BUY" | "SELL";
    amount: number;
    quantity: number;
    price: number;
    currency: "USD" | "KRW";
    note: string;
  }) => {
    if (!user) {
      setMessage("로그인 후 저장할 수 있습니다.");
      return;
    }
    const tx: Transaction = {
      id: crypto.randomUUID(),
      symbol: String(values.symbol),
      type: values.type,
      amount: Number(values.amount),
      quantity: Number(values.quantity),
      price: Number(values.price),
      currency: values.currency,
      executedAt: new Date(),
      note: values.note,
    };
    await saveTransaction(user.uid, tx);
    setMessage("거래 기록을 저장했습니다.");
  };

  const submitCash = async (values: {
    currency: Currency;
    amount: number;
    exchangeRate?: number;
    type: "DEPOSIT" | "WITHDRAWAL";
  }) => {
    if (!user) {
      setMessage("로그인 후 저장할 수 있습니다.");
      return;
    }
    const dep: CashDeposit = {
      id: crypto.randomUUID(),
      currency: values.currency as Currency,
      amount: Number(values.amount),
      exchangeRate: values.exchangeRate ? Number(values.exchangeRate) : undefined,
      type: values.type,
      executedAt: new Date(),
    };
    await saveCashDeposit(user.uid, dep);
    setMessage("충전/인출 기록을 저장했습니다.");
  };

  return (
    <div className="section">
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>거래/충전 기록</h1>
      <p className="muted">매수·매도·충전 이력을 저장해 통계를 준비합니다.</p>

      <AuthGate>
        <div className="grid-3">
          <form
            className="card"
            style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}
            onSubmit={txForm.handleSubmit(submitTx)}
          >
            <h3>매수/매도 기록</h3>
            <input placeholder="심볼" {...txForm.register("symbol")} />
            <select {...txForm.register("type")}>
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
            <input type="number" step="0.01" placeholder="금액" {...txForm.register("amount")} />
            <input type="number" step="0.0001" placeholder="수량" {...txForm.register("quantity")} />
            <input type="number" step="0.01" placeholder="단가" {...txForm.register("price")} />
            <select {...txForm.register("currency")}>
              <option value="USD">USD</option>
              <option value="KRW">KRW</option>
            </select>
            <input placeholder="메모" {...txForm.register("note")} />
            <button type="submit" className="btn btn-primary">
              거래 저장
            </button>
          </form>

          <form
            className="card"
            style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}
            onSubmit={cashForm.handleSubmit(submitCash)}
          >
            <h3>충전/인출</h3>
            <select {...cashForm.register("type")}>
              <option value="DEPOSIT">입금</option>
              <option value="WITHDRAWAL">출금</option>
            </select>
            <select {...cashForm.register("currency")}>
              <option value="KRW">KRW</option>
              <option value="USD">USD</option>
            </select>
            <input type="number" step="0.01" placeholder="금액" {...cashForm.register("amount")} />
            <input
              type="number"
              step="0.01"
              placeholder="환율(USD 선택 시)"
              {...cashForm.register("exchangeRate")}
            />
            <button type="submit" className="btn btn-primary">
              기록 저장
            </button>
          </form>
        </div>

        {message && <p className="muted">{message}</p>}
      </AuthGate>
    </div>
  );
}

