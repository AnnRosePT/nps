export interface InflationInput {
  monthlyPensionNominal: number;
  yearsToRetirement: number;
  annualInflationRate: number; // e.g., 6 for 6%
  postRetirementYears?: number; // e.g., 15 years into retirement
}

export interface InflationResult {
  monthlyPensionNominal: number;
  realPurchasingPowerAtRetirement: number;
  realPurchasingPowerMidRetirement: number;
  erosionPercentageAtRetirement: number;
  requiredNominalCorpusMultiplier: number;
}

/**
 * Computes the inflation-adjusted real purchasing power of a projected NPS pension
 * both at the point of retirement and after N years into retirement.
 */
export function calculateInflationImpact(input: InflationInput): InflationResult {
  const {
    monthlyPensionNominal,
    yearsToRetirement,
    annualInflationRate,
    postRetirementYears = 10,
  } = input;

  const rate = Math.max(0, annualInflationRate) / 100;
  const discountFactorRet = Math.pow(1 + rate, Math.max(0, yearsToRetirement));
  const discountFactorMid = Math.pow(1 + rate, Math.max(0, yearsToRetirement + postRetirementYears));

  const realAtRet = Math.round(monthlyPensionNominal / discountFactorRet);
  const realMidRet = Math.round(monthlyPensionNominal / discountFactorMid);

  const erosionPercentageAtRetirement =
    monthlyPensionNominal > 0
      ? Number((((monthlyPensionNominal - realAtRet) / monthlyPensionNominal) * 100).toFixed(1))
      : 0;

  return {
    monthlyPensionNominal,
    realPurchasingPowerAtRetirement: realAtRet,
    realPurchasingPowerMidRetirement: realMidRet,
    erosionPercentageAtRetirement,
    requiredNominalCorpusMultiplier: Number(discountFactorRet.toFixed(2)),
  };
}
