/**
 * NPS Tier-II Voluntary Savings & Liquidity Calculator Engine
 * Calculates wealth accumulation with zero lock-in, comparing
 * returns against traditional Bank Fixed Deposits (FD).
 */

export interface Tier2Input {
  initialDeposit: number;
  monthlyDeposit: number;
  durationYears: number; // 1 to 25 years
  expectedReturnRate?: number; // default 10.5%
  bankFdRate?: number; // default 7.0%
}

export interface Tier2ComparisonResult {
  durationYears: number;
  totalDeposited: number;
  tier2FinalValue: number;
  tier2InterestEarned: number;
  fdFinalValue: number;
  fdInterestEarned: number;
  outperformance: number; // Additional wealth generated over FD
  outperformancePercent: number;
  yearlyProgression: {
    year: number;
    invested: number;
    tier2Value: number;
    fdValue: number;
  }[];
}

/**
 * Calculates compound growth for monthly and lump-sum investments.
 */
function compoundGrowth(initial: number, monthly: number, years: number, annualRate: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;

  let totalValue = initial * Math.pow(1 + r, n);
  if (r > 0 && monthly > 0) {
    totalValue += monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  } else if (r === 0 && monthly > 0) {
    totalValue += monthly * n;
  }
  return Math.round(totalValue);
}

/**
 * Compares NPS Tier-II wealth generation with a standard Bank Fixed Deposit.
 */
export function calculateTier2Comparison(input: Tier2Input): Tier2ComparisonResult {
  const initial = Math.max(0, input.initialDeposit);
  const monthly = Math.max(0, input.monthlyDeposit);
  const years = Math.max(1, Math.min(25, input.durationYears));
  const tier2Rate = input.expectedReturnRate ?? 10.5;
  const fdRate = input.bankFdRate ?? 7.0;

  const totalDeposited = initial + monthly * years * 12;
  const tier2FinalValue = compoundGrowth(initial, monthly, years, tier2Rate);
  const fdFinalValue = compoundGrowth(initial, monthly, years, fdRate);

  const tier2InterestEarned = Math.max(0, tier2FinalValue - totalDeposited);
  const fdInterestEarned = Math.max(0, fdFinalValue - totalDeposited);
  const outperformance = Math.max(0, tier2FinalValue - fdFinalValue);
  const outperformancePercent = fdFinalValue > 0 ? Number(((outperformance / fdFinalValue) * 100).toFixed(1)) : 0;

  const yearlyProgression: Tier2ComparisonResult['yearlyProgression'] = [];
  for (let yr = 1; yr <= years; yr++) {
    const investedSoFar = initial + monthly * yr * 12;
    const t2Val = compoundGrowth(initial, monthly, yr, tier2Rate);
    const fdVal = compoundGrowth(initial, monthly, yr, fdRate);
    yearlyProgression.push({
      year: yr,
      invested: investedSoFar,
      tier2Value: t2Val,
      fdValue: fdVal,
    });
  }

  return {
    durationYears: years,
    totalDeposited,
    tier2FinalValue,
    tier2InterestEarned,
    fdFinalValue,
    fdInterestEarned,
    outperformance,
    outperformancePercent,
    yearlyProgression,
  };
}
