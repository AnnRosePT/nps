/**
 * Annual SIP Step-Up Calculator Engine
 * Demonstrates the dramatic compounding impact of stepping up contributions
 * by 5% or 10% each year in line with salary increments.
 */

export interface StepUpInput {
  initialMonthlySip: number;
  annualStepUpPercent: number; // e.g., 5 or 10%
  investmentYears: number;
  expectedAnnualReturn: number; // e.g., 10%
}

export interface StepUpComparison {
  totalInvestedFlat: number;
  totalCorpusFlat: number;
  totalInvestedStepUp: number;
  totalCorpusStepUp: number;
  extraWealthGenerated: number;
  multiplier: number;
}

export function calculateSipStepUp(input: StepUpInput): StepUpComparison {
  const { initialMonthlySip, annualStepUpPercent, investmentYears, expectedAnnualReturn } = input;
  const years = Math.max(1, Math.min(40, investmentYears));
  const r = (expectedAnnualReturn / 100) / 12;

  // Flat SIP calculation
  const months = years * 12;
  const totalInvestedFlat = initialMonthlySip * months;
  const totalCorpusFlat = Math.round(
    initialMonthlySip * ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
  );

  // Step-up calculation
  let totalInvestedStepUp = 0;
  let totalCorpusStepUp = 0;
  let currentMonthly = initialMonthlySip;

  for (let yr = 1; yr <= years; yr++) {
    for (let m = 1; m <= 12; m++) {
      totalInvestedStepUp += currentMonthly;
      const monthsRemaining = (years - yr) * 12 + (12 - m + 1);
      totalCorpusStepUp += currentMonthly * Math.pow(1 + r, monthsRemaining);
    }
    currentMonthly = Math.round(currentMonthly * (1 + annualStepUpPercent / 100));
  }

  totalCorpusStepUp = Math.round(totalCorpusStepUp);
  const extraWealthGenerated = Math.max(0, totalCorpusStepUp - totalCorpusFlat);
  const multiplier = Number((totalCorpusStepUp / totalCorpusFlat).toFixed(2));

  return {
    totalInvestedFlat,
    totalCorpusFlat,
    totalInvestedStepUp,
    totalCorpusStepUp,
    extraWealthGenerated,
    multiplier,
  };
}
