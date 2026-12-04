export type DefermentMode = 'lump_sum_only' | 'annuity_only' | 'both_continuation';

export interface DefermentInput {
  corpusAt60: number;
  deferYears: number; // Max 15 years (until age 75)
  expectedAnnualReturn: number; // e.g., 8.5
  annualContributionDuringDeferment: number;
  mode: DefermentMode;
}

export interface DefermentResult {
  finalAge: number;
  deferredCorpus: number;
  corpusGrowthDelta: number;
  lumpSum60Percent: number;
  annuity40Percent: number;
  isValidAgeLimit: boolean;
  ruleSummary: string;
}

/**
 * Simulates PFRDA NPS Deferment & Continuation rules between ages 60 and 75.
 * Subscribers may defer lump-sum withdrawal up to age 75 and/or defer annuity purchase up to 3 years (or continue contributing up to age 75).
 */
export function simulateNpsDeferment(input: DefermentInput): DefermentResult {
  const { corpusAt60, deferYears, expectedAnnualReturn, annualContributionDuringDeferment, mode } = input;
  const clampedYears = Math.max(0, Math.min(15, deferYears));
  const finalAge = 60 + clampedYears;
  const r = Math.max(0, expectedAnnualReturn) / 100;

  let balance = corpusAt60;
  const canContribute = mode === 'both_continuation';

  for (let yr = 0; yr < clampedYears; yr++) {
    if (canContribute) {
      balance += annualContributionDuringDeferment;
    }
    balance = balance * (1 + r);
  }

  const deferredCorpus = Math.round(balance);
  const corpusGrowthDelta = deferredCorpus - Math.round(corpusAt60);
  const lumpSum60Percent = Math.round(deferredCorpus * 0.6);
  const annuity40Percent = deferredCorpus - lumpSum60Percent;

  const isAnnuityValid = mode !== 'annuity_only' || clampedYears <= 3;

  const ruleSummary =
    mode === 'annuity_only'
      ? 'Annuity deferment is permitted for up to 3 years after age 60 (lump-sum 60% withdrawn at 60).'
      : mode === 'lump_sum_only'
      ? 'Lump-sum withdrawal can be deferred up to age 75 with phased or single withdrawal.'
      : 'Full continuation up to age 75 allows fresh contributions + 80CCD(1B) tax deductions.';

  return {
    finalAge,
    deferredCorpus,
    corpusGrowthDelta,
    lumpSum60Percent,
    annuity40Percent,
    isValidAgeLimit: finalAge <= 75 && isAnnuityValid,
    ruleSummary,
  };
}
