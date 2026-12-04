import { describe, it, expect } from 'vitest';
import { simulateNpsDeferment } from '../lib/defermentSimulator';

describe('defermentSimulator', () => {
  it('models full continuation up to age 75 with fresh contributions and compounding', () => {
    const res = simulateNpsDeferment({
      corpusAt60: 5000000,
      deferYears: 10,
      expectedAnnualReturn: 9,
      annualContributionDuringDeferment: 100000,
      mode: 'both_continuation',
    });

    expect(res.finalAge).toBe(70);
    expect(res.isValidAgeLimit).toBe(true);
    expect(res.deferredCorpus).toBeGreaterThan(12000000);
    expect(res.corpusGrowthDelta).toBeGreaterThan(7000000);
    expect(res.lumpSum60Percent + res.annuity40Percent).toBe(res.deferredCorpus);
  });

  it('flags annuity-only deferment exceeding 3 years as exceeding PFRDA limit', () => {
    const res = simulateNpsDeferment({
      corpusAt60: 2000000,
      deferYears: 5,
      expectedAnnualReturn: 8,
      annualContributionDuringDeferment: 0,
      mode: 'annuity_only',
    });

    expect(res.isValidAgeLimit).toBe(false);
    expect(res.ruleSummary).toContain('up to 3 years');
  });
});
