"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Resolver, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PortfolioInput, TargetRatio } from "@/lib/types";
import { useAuth } from "@/lib/useAuth";
import { fetchPortfolio, savePortfolio } from "@/lib/firestore";
import { AuthGate } from "@/components/AuthGate";

const positionSchema = z.object({
  symbol: z.string().min(1),
  name: z.string().min(1),
  market: z.enum(["US", "KR"]),
  currency: z.enum(["USD", "KRW"]),
  quantity: z.coerce.number().nonnegative(),
  averagePrice: z.coerce.number().nonnegative(),
  currentPrice: z.coerce.number().nonnegative(),
});

const targetSchema = z.object({
  symbol: z.string().min(1),
  targetPercent: z.coerce.number().min(0).max(100),
  minPercent: z.coerce.number().min(0).max(100).optional(),
  maxPercent: z.coerce.number().min(0).max(100).optional(),
});

const formSchema = z.object({
  positions: z.array(positionSchema).min(1, "최소 1개 종목이 필요합니다"),
  targets: z.array(targetSchema).min(1, "목표 비중을 입력하세요"),
  band: z.coerce.number().min(0).max(20).default(5),
});

type FormValues = z.infer<typeof formSchema>;

const presets: Record<string, TargetRatio[]> = {
  conservative: [
    { symbol: "KODEX200", targetPercent: 40 },
    { symbol: "QQQ", targetPercent: 20 },
    { symbol: "BND", targetPercent: 20 },
    { symbol: "CASH", targetPercent: 20 },
  ],
  balanced: [
    { symbol: "QQQ", targetPercent: 30 },
    { symbol: "VOO", targetPercent: 30 },
    { symbol: "BND", targetPercent: 20 },
    { symbol: "CASH", targetPercent: 20 },
  ],
  aggressive: [
    { symbol: "NVDA", targetPercent: 25 },
    { symbol: "QQQ", targetPercent: 25 },
    { symbol: "MGK", targetPercent: 25 },
    { symbol: "META", targetPercent: 15 },
    { symbol: "CASH", targetPercent: 10 },
  ],
};

function parseCsv(text: string) {
  const rows = text
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean);
  const [header, ...rest] = rows;
  const cols = header.split(",").map((c) => c.trim().toLowerCase());
  const idx = (key: string) => cols.findIndex((c) => c === key);

  return rest.map((r) => {
    const cells = r.split(",").map((c) => c.trim());
    return {
      symbol: cells[idx("symbol")] || "",
      name: cells[idx("name")] || "",
      market: (cells[idx("market")] || "US") as "US" | "KR",
      currency: (cells[idx("currency")] || "USD") as "USD" | "KRW",
      quantity: Number(cells[idx("quantity")] || 0),
      averagePrice: Number(cells[idx("averagePrice")] || cells[idx("averageprice")] || 0),
      currentPrice: Number(cells[idx("currentPrice")] || cells[idx("currentprice")] || 0),
    };
  });
}

export default function PortfolioPage() {
  const [message, setMessage] = useState<string | null>(null);
  const { user } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema) as Resolver<FormValues>,
    defaultValues: {
      band: 5,
      positions: [
        {
          symbol: "NVDA",
          name: "Nvidia",
          market: "US",
          currency: "USD",
          quantity: 1,
          averagePrice: 140,
          currentPrice: 145,
        },
      ],
      targets: presets.aggressive,
    },
  });

  const positions = useWatch({ control: form.control, name: "positions" });
  const targets = useWatch({ control: form.control, name: "targets" });
  const total = useMemo(
    () => positions.reduce((sum, p) => sum + p.quantity * p.currentPrice, 0),
    [positions]
  );

  const handleCsv = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const text = reader.result as string;
          const parsed = parseCsv(text);
          form.setValue("positions", parsed);
          setMessage(`CSV에서 ${parsed.length}개 종목을 불러왔습니다.`);
        } catch {
          setMessage("CSV 파싱에 실패했습니다. header: symbol,name,market,currency,quantity,averagePrice,currentPrice");
        }
      };
      reader.readAsText(file, "utf-8");
    },
    [form]
  );

  useEffect(() => {
    if (!user) return;
    fetchPortfolio(user.uid)
      .then((data) => {
        if (data) {
          form.reset({
            band: 5,
            positions: data.positions,
            targets: data.targets as TargetRatio[],
          });
          setMessage("저장된 포트폴리오를 불러왔습니다.");
        }
      })
  }, [user, form]);

  const onSubmit = async (values: FormValues) => {
    if (!user) {
      setMessage("로그인 후 저장할 수 있습니다.");
      return;
    }
    const payload: PortfolioInput = {
      positions: values.positions,
      targets: values.targets.map((t) => ({
        ...t,
        minPercent: t.minPercent ?? Math.max(t.targetPercent - values.band, 0),
        maxPercent: t.maxPercent ?? Math.min(t.targetPercent + values.band, 100),
      })),
    };
    await savePortfolio(user.uid, payload);
    setMessage("포트폴리오/목표 비중을 저장했습니다.");
  };

  return (
    <div className="section">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700 }}>포트폴리오 & 목표 비중</h1>
          <p className="muted">수동 입력 또는 CSV 업로드로 종목/비중을 관리하세요.</p>
        </div>
        <select
          onChange={(e) => form.setValue("targets", presets[e.target.value] || presets.balanced)}
          className="btn btn-outline"
          defaultValue="balanced"
        >
          <option value="conservative">보수</option>
          <option value="balanced">균형</option>
          <option value="aggressive">공격</option>
        </select>
      </div>

      <AuthGate>
        <form onSubmit={form.handleSubmit(onSubmit)} className="card" style={{ padding: 18 }}>
        <div style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
          <label className="muted">허용 밴드(±%p)</label>
          <input
            type="number"
            defaultValue={5}
            min={0}
            max={20}
            className="card"
            style={{ padding: 8, width: 90 }}
            {...form.register("band", { valueAsNumber: true })}
          />
          <input
            type="file"
            accept=".csv"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleCsv(f);
            }}
            className="muted"
          />
        </div>

        <div className="section" style={{ marginTop: 0 }}>
          <h3>포트폴리오 입력</h3>
          {positions?.map((pos, idx) => (
            <div
              key={idx}
              className="card"
              style={{ padding: 12, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 10 }}
            >
              <input placeholder="심볼" defaultValue={pos.symbol} {...form.register(`positions.${idx}.symbol` as const)} />
              <input placeholder="이름" defaultValue={pos.name} {...form.register(`positions.${idx}.name` as const)} />
              <select defaultValue={pos.market} {...form.register(`positions.${idx}.market` as const)}>
                <option value="US">US</option>
                <option value="KR">KR</option>
              </select>
              <select defaultValue={pos.currency} {...form.register(`positions.${idx}.currency` as const)}>
                <option value="USD">USD</option>
                <option value="KRW">KRW</option>
              </select>
              <input type="number" step="0.01" placeholder="수량" {...form.register(`positions.${idx}.quantity` as const)} />
              <input
                type="number"
                step="0.01"
                placeholder="평단가"
                {...form.register(`positions.${idx}.averagePrice` as const)}
              />
              <input
                type="number"
                step="0.01"
                placeholder="현재가"
                {...form.register(`positions.${idx}.currentPrice` as const)}
              />
            </div>
          ))}
          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              form.setValue("positions", [
                ...form.getValues("positions"),
                {
                  symbol: "",
                  name: "",
                  market: "US",
                  currency: "USD",
                  quantity: 0,
                  averagePrice: 0,
                  currentPrice: 0,
                },
              ])
            }
          >
            + 종목 추가
          </button>
        </div>

        <div className="section">
          <h3>목표 비중</h3>
          {targets?.map((t, idx) => (
            <div
              key={idx}
              className="card"
              style={{ padding: 12, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}
            >
              <input placeholder="심볼" defaultValue={t.symbol} {...form.register(`targets.${idx}.symbol` as const)} />
              <input
                type="number"
                step="0.1"
                placeholder="목표 %"
                {...form.register(`targets.${idx}.targetPercent` as const)}
              />
              <input
                type="number"
                step="0.1"
                placeholder="최소 % (옵션)"
                {...form.register(`targets.${idx}.minPercent` as const)}
              />
              <input
                type="number"
                step="0.1"
                placeholder="최대 % (옵션)"
                {...form.register(`targets.${idx}.maxPercent` as const)}
              />
            </div>
          ))}
          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              form.setValue("targets", [
                ...form.getValues("targets"),
                { symbol: "", targetPercent: 0, minPercent: undefined, maxPercent: undefined },
              ])
            }
          >
            + 목표 추가
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18 }}>
          <span className="muted">총 평가액(입력 값 기준): ${total.toLocaleString()}</span>
          <button type="submit" className="btn btn-primary">
            저장
          </button>
        </div>
        </form>

        {message && <p className="muted">{message}</p>}
      </AuthGate>
    </div>
  );
}

