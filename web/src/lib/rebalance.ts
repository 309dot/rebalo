import { PortfolioInput, RebalanceAction, RebalanceResult } from "./types";

export function calculateWeights(portfolio: PortfolioInput) {
  const totalValue = portfolio.positions.reduce(
    (sum, p) => sum + p.quantity * p.currentPrice,
    0
  );
  const weights: Record<string, number> = {};
  portfolio.positions.forEach((p) => {
    weights[p.symbol] = totalValue === 0 ? 0 : (p.quantity * p.currentPrice * 100) / totalValue;
  });
  return { totalValue, weights };
}

export function rebalancePortfolio(
  portfolio: PortfolioInput,
  band = 5
): RebalanceResult | null {
  const { totalValue, weights } = calculateWeights(portfolio);
  if (totalValue === 0) return null;

  const actions: RebalanceAction[] = [];
  let expectedBenefit = 0;
  let totalFees = 0;
  let step = 1;

  portfolio.targets.forEach((target) => {
    const current = weights[target.symbol] ?? 0;
    const diff = current - target.targetPercent;
    if (Math.abs(diff) < band) return;

    if (diff > 0) {
      const sellAmount = (diff / 100) * totalValue;
      const fee = sellAmount * 0.001; // 0.1% 가정
      actions.push({
        type: "SELL",
        symbol: target.symbol,
        amount: sellAmount,
        reason: `목표 비중 초과 (+${diff.toFixed(1)}%p)`,
        fee,
        step: step++,
        targetAppLink: "https://broker.example/sell",
      });
      totalFees += fee;
    } else {
      const buyAmount = (Math.abs(diff) / 100) * totalValue;
      const fee = buyAmount * 0.001; // 0.1% 가정
      actions.push({
        type: "BUY",
        symbol: target.symbol,
        amount: buyAmount,
        reason: `목표 비중 부족 (${diff.toFixed(1)}%p)`,
        fee,
        step: step++,
        targetAppLink: "https://broker.example/buy",
      });
      totalFees += fee;
    }

    expectedBenefit += Math.min(Math.abs(diff), band) * 0.05;
  });

  if (actions.length === 0) return null;

  return {
    actions,
    expectedBenefitPercent: Number(expectedBenefit.toFixed(1)),
    achievementRate: 98,
    totalFees: Number(totalFees.toFixed(0)),
  };
}

