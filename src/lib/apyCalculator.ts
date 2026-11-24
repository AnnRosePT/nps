/**
 * Atal Pension Yojana (APY) vs. NPS Comprehensive Comparison Engine
 * Computes guaranteed monthly pensions under APY vs. market-linked returns in NPS.
 */

export interface ApyTier {
  monthlyPension: 1000 | 2000 | 3000 | 4000 | 5000;
  monthlyContributionAge18: number;
  monthlyContributionAge30: number;
  monthlyContributionAge39: number;
}

export const APY_SLABS: ApyTier[] = [
  { monthlyPension: 1000, monthlyContributionAge18: 42, monthlyContributionAge30: 116, monthlyContributionAge39: 264 },
  { monthlyPension: 2000, monthlyContributionAge18: 84, monthlyContributionAge30: 233, monthlyContributionAge39: 528 },
  { monthlyPension: 3000, monthlyContributionAge18: 126, monthlyContributionAge30: 349, monthlyContributionAge39: 792 },
  { monthlyPension: 4000, monthlyContributionAge18: 168, monthlyContributionAge30: 465, monthlyContributionAge39: 1056 },
  { monthlyPension: 5000, monthlyContributionAge18: 210, monthlyContributionAge30: 577, monthlyContributionAge39: 1318 },
];

export interface SchemeComparison {
  entryAge: number;
  monthlyContribution: number;
  apyGuaranteedPension: number;
  npsProjectedCorpus: number;
  npsProjectedMonthlyPension: number;
  difference: number;
}

export function compareApyAndNps(entryAge: number, monthlyContribution: number): SchemeComparison {
  const age = Math.max(18, Math.min(39, entryAge));
  const months = (60 - age) * 12;

  // NPS projection at 10% CAGR
  const r = 0.10 / 12;
  const npsCorpus = Math.round(monthlyContribution * ((Math.pow(1 + r, months) - 1) / r) * (1 + r));
  // 40% annuity at 6%
  const npsMonthlyPension = Math.round((npsCorpus * 0.4 * 0.06) / 12);

  // APY provides fixed ₹1,000 to ₹5,000 depending on fixed contribution
  let apyPension = 1000;
  if (monthlyContribution >= 1318 || (age <= 30 && monthlyContribution >= 577) || (age <= 18 && monthlyContribution >= 210)) {
    apyPension = 5000;
  } else if (monthlyContribution >= 792 || (age <= 30 && monthlyContribution >= 349)) {
    apyPension = 3000;
  }

  return {
    entryAge: age,
    monthlyContribution,
    apyGuaranteedPension: apyPension,
    npsProjectedCorpus: npsCorpus,
    npsProjectedMonthlyPension: npsMonthlyPension,
    difference: npsMonthlyPension - apyPension,
  };
}
