import { describe, it, expect } from 'vitest';
import { calculateInflationImpact } from '../lib/inflationCalculator';

describe('inflationCalculator', () => {
  it('computes real purchasing power erosion accurately over 20 years at 6% inflation', () => {
    const res = calculateInflationImpact({
      monthlyPensionNominal: 100000,
      yearsToRetirement: 20,
      annualInflationRate: 6,
      postRetirementYears: 10,
    });

    // (1.06)^20 ~= 3.207 -> 100000 / 3.207 ~= 31180
    expect(res.realPurchasingPowerAtRetirement).toBeGreaterThan(30000);
    expect(res.realPurchasingPowerAtRetirement).toBeLessThan(33000);
    expect(res.realPurchasingPowerMidRetirement).toBeLessThan(res.realPurchasingPowerAtRetirement);
    expect(res.erosionPercentageAtRetirement).toBeGreaterThan(65);
    expect(res.requiredNominalCorpusMultiplier).toBeGreaterThan(3);
  });

  it('returns identical purchasing power when inflation rate is 0%', () => {
    const res = calculateInflationImpact({
      monthlyPensionNominal: 50000,
      yearsToRetirement: 15,
      annualInflationRate: 0,
    });

    expect(res.realPurchasingPowerAtRetirement).toBe(50000);
    expect(res.erosionPercentageAtRetirement).toBe(0);
    expect(res.requiredNominalCorpusMultiplier).toBe(1);
  });
});
