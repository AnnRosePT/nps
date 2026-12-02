export type ExitScenario = 'superannuation' | 'premature';

export interface ExitRulesInput {
  age: number;
  yearsInNps: number;
  totalCorpus: number;
  scenario: ExitScenario;
}

export interface ExitRulesResult {
  isEligible: boolean;
  eligibilityReason: string;
  fullLumpSumPermitted: boolean;
  lumpSumPercentage: number;
  annuityPercentage: number;
  lumpSumAmount: number;
  annuityAmount: number;
  taxExemptLumpSum: boolean;
  fullWithdrawalThreshold: number;
}

/**
 * Evaluates PFRDA Exit & Withdrawal regulations:
 * - Superannuation (Age >= 60): 60% tax-free lump-sum, 40% annuity; 100% lump-sum if corpus <= ₹5,00,000.
 * - Premature Exit (Age < 60): Requires >= 5 years tenure (or 10 years legacy); 20% lump-sum, 80% annuity; 100% lump-sum if corpus <= ₹2,50,000.
 */
export function evaluateNpsExit(input: ExitRulesInput): ExitRulesResult {
  const { age, yearsInNps, totalCorpus, scenario } = input;

  if (scenario === 'superannuation') {
    const isEligible = age >= 60;
    const threshold = 500000;
    const fullLumpSumPermitted = totalCorpus <= threshold;
    const lumpSumPercentage = fullLumpSumPermitted ? 100 : 60;
    const annuityPercentage = 100 - lumpSumPercentage;

    return {
      isEligible,
      eligibilityReason: isEligible
        ? 'Eligible for normal superannuation exit at age 60 or above.'
        : 'Normal exit requires subscriber to be at least 60 years old (or superannuation age).',
      fullLumpSumPermitted,
      lumpSumPercentage,
      annuityPercentage,
      lumpSumAmount: Math.round((totalCorpus * lumpSumPercentage) / 100),
      annuityAmount: Math.round((totalCorpus * annuityPercentage) / 100),
      taxExemptLumpSum: true,
      fullWithdrawalThreshold: threshold,
    };
  }

  // Premature exit scenario
  const isEligible = yearsInNps >= 5;
  const threshold = 250000;
  const fullLumpSumPermitted = totalCorpus <= threshold;
  const lumpSumPercentage = fullLumpSumPermitted ? 100 : 20;
  const annuityPercentage = 100 - lumpSumPercentage;

  return {
    isEligible,
    eligibilityReason: isEligible
      ? 'Eligible for premature exit (completed 5+ years of NPS subscription).'
      : `Premature exit requires at least 5 years in NPS. Current tenure: ${yearsInNps} year(s).`,
    fullLumpSumPermitted,
    lumpSumPercentage,
    annuityPercentage,
    lumpSumAmount: Math.round((totalCorpus * lumpSumPercentage) / 100),
    annuityAmount: Math.round((totalCorpus * annuityPercentage) / 100),
    taxExemptLumpSum: true,
    fullWithdrawalThreshold: threshold,
  };
}
