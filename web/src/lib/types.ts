export type Market = "US" | "KR";
export type Currency = "USD" | "KRW";

export interface StockPosition {
  symbol: string;
  name: string;
  market: Market;
  currency: Currency;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
}

export interface TargetRatio {
  symbol: string;
  targetPercent: number;
  minPercent?: number;
  maxPercent?: number;
}

export interface PortfolioInput {
  positions: StockPosition[];
  targets: TargetRatio[];
  cashKRW?: number;
  cashUSD?: number;
}

export type RebalanceActionType = "BUY" | "SELL";

export interface RebalanceAction {
  type: RebalanceActionType;
  symbol: string;
  amount: number;
  reason: string;
  fee?: number;
  step?: number;
  targetAppLink?: string;
}

export interface RebalanceResult {
  actions: RebalanceAction[];
  expectedBenefitPercent: number;
  achievementRate: number;
  totalFees?: number;
}

export interface Transaction {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  amount: number; // 금액
  quantity: number;
  price: number;
  currency: Currency;
  executedAt: Date;
  note?: string;
}

export interface CashDeposit {
  id: string;
  currency: Currency;
  amount: number;
  exchangeRate?: number; // USD일 때 환율
  type: "DEPOSIT" | "WITHDRAWAL";
  executedAt: Date;
}

