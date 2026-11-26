/**
 * NPS Asset Allocation & Rebalancing Recommendation Engine
 */

export interface AssetAllocation {
  equity: number; // Asset Class E (%)
  corporateDebt: number; // Asset Class C (%)
  governmentBonds: number; // Asset Class G (%)
  alternativeAssets: number; // Asset Class A (%)
}

export interface RebalanceSuggestion {
  isBalanced: boolean;
  recommendedEquity: number;
  currentEquity: number;
  equityDeviation: number;
  actionRequired: 'Reduce Equity Exposure' | 'Increase Equity Exposure' | 'Portfolio Optimal';
  commentary: string;
}

export function evaluatePortfolioBalance(current: AssetAllocation, subscriberAge: number): RebalanceSuggestion {
  // PFRDA Rule of thumb: Ideal equity = Math.min(75, 100 - age)
  const idealEquity = Math.min(75, Math.max(15, 100 - subscriberAge));
  const deviation = current.equity - idealEquity;

  let action: RebalanceSuggestion['actionRequired'] = 'Portfolio Optimal';
  let commentary = 'Your current asset allocation matches your risk profile and age horizon.';

  if (deviation > 10) {
    action = 'Reduce Equity Exposure';
    commentary = `Your equity exposure (${current.equity}%) exceeds the recommended age-aligned benchmark (${idealEquity}%). Consider shifting gains to Corporate Debt or Govt Securities to lock in profits.`;
  } else if (deviation < -10) {
    action = 'Increase Equity Exposure';
    commentary = `Your equity exposure (${current.equity}%) is below the recommended capacity (${idealEquity}%). Consider allocating more to Class E for higher compounding growth.`;
  }

  return {
    isBalanced: Math.abs(deviation) <= 10,
    recommendedEquity: idealEquity,
    currentEquity: current.equity,
    equityDeviation: deviation,
    actionRequired: action,
    commentary,
  };
}
