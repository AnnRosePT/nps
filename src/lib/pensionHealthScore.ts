/**
 * NPS Saathi Pension Health & Readiness Score Engine
 * Computes retirement readiness (0 - 100), income replacement ratio,
 * and personalized improvement tips.
 */

export interface HealthScoreInput {
  currentAge: number;
  monthlySalary: number;
  monthlyNpsContribution: number;
  currentCorpus: number;
  retirementAge?: number;
}

export interface HealthScoreResult {
  score: number; // 0 to 100
  rating: 'Needs Attention' | 'Fair' | 'Good' | 'Excellent';
  replacementRatio: number; // % of current salary expected as monthly pension
  projectedMonthlyPension: number;
  savingsRate: number; // % of salary contributed to NPS
  tips: string[];
}

export function calculatePensionHealthScore(input: HealthScoreInput): HealthScoreResult {
  const age = Math.max(18, Math.min(input.currentAge, 65));
  const retAge = input.retirementAge && input.retirementAge > age ? input.retirementAge : 60;
  const yearsLeft = Math.max(1, retAge - age);
  const salary = Math.max(1000, input.monthlySalary);
  const contribution = Math.max(0, input.monthlyNpsContribution);
  const currentCorpus = Math.max(0, input.currentCorpus);

  // Savings rate
  const savingsRate = Number(((contribution / salary) * 100).toFixed(1));

  // Quick projected corpus accumulation at standard 10% CAGR
  const r = 0.10 / 12;
  const n = yearsLeft * 12;
  const futureContrib = r > 0 && contribution > 0 ? contribution * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : 0;
  const futureCorpus = currentCorpus * Math.pow(1 + r, n) + futureContrib;

  // Monthly annuity (40% corpus at 6% annuity rate) + 60% lump sum SWP
  const annuityCorpus = futureCorpus * 0.4;
  const projectedMonthlyPension = Math.round((annuityCorpus * 0.06) / 12);

  // Income replacement ratio
  const replacementRatio = Number(((projectedMonthlyPension / salary) * 100).toFixed(1));

  // Compute composite score (out of 100)
  // 1. Savings rate component (max 40 pts for 15% savings rate)
  const savingsScore = Math.min(40, (savingsRate / 15) * 40);

  // 2. Replacement ratio component (max 40 pts for 50% replacement)
  const replacementScore = Math.min(40, (replacementRatio / 50) * 40);

  // 3. Time horizon / current corpus preparedness (max 20 pts)
  const preparednessScore = Math.min(20, (currentCorpus / (salary * 12)) * 10 + (yearsLeft > 15 ? 10 : 5));

  const rawScore = Math.round(savingsScore + replacementScore + preparednessScore);
  const score = Math.max(10, Math.min(100, rawScore));

  let rating: HealthScoreResult['rating'] = 'Needs Attention';
  if (score >= 80) rating = 'Excellent';
  else if (score >= 65) rating = 'Good';
  else if (score >= 45) rating = 'Fair';

  const tips: string[] = [];
  if (savingsRate < 10) {
    tips.push(`Increase your monthly contribution to at least 10% of salary (₹${Math.round(salary * 0.1)}/mo) to maximize compounding.`);
  }
  if (replacementRatio < 50) {
    tips.push(`Your projected pension covers ${replacementRatio}% of current salary. Aim for at least 50% income replacement.`);
  }
  if (contribution * 12 < 50000) {
    tips.push('Contribute up to ₹50,000 annually to claim exclusive Section 80CCD(1B) tax deduction.');
  }
  if (tips.length === 0) {
    tips.push('Excellent retirement planning discipline! Maintain current contributions and review PFM annually.');
  }

  return {
    score,
    rating,
    replacementRatio,
    projectedMonthlyPension,
    savingsRate,
    tips,
  };
}
