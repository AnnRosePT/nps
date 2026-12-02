import { describe, it, expect } from 'vitest';
import { evaluateNpsExit } from '../lib/exitRulesEngine';

describe('exitRulesEngine', () => {
  it('applies 60/40 split for normal superannuation exit above ₹5L', () => {
    const result = evaluateNpsExit({
      age: 60,
      yearsInNps: 20,
      totalCorpus: 1000000,
      scenario: 'superannuation',
    });

    expect(result.isEligible).toBe(true);
    expect(result.fullLumpSumPermitted).toBe(false);
    expect(result.lumpSumPercentage).toBe(60);
    expect(result.annuityPercentage).toBe(40);
    expect(result.lumpSumAmount).toBe(600000);
    expect(result.annuityAmount).toBe(400000);
  });

  it('allows 100% lump sum withdrawal at age 60 if corpus is ₹5L or less', () => {
    const result = evaluateNpsExit({
      age: 62,
      yearsInNps: 10,
      totalCorpus: 450000,
      scenario: 'superannuation',
    });

    expect(result.isEligible).toBe(true);
    expect(result.fullLumpSumPermitted).toBe(true);
    expect(result.lumpSumPercentage).toBe(100);
    expect(result.annuityAmount).toBe(0);
  });

  it('enforces 5-year lock-in and 20/80 split for premature exit above ₹2.5L', () => {
    const ineligible = evaluateNpsExit({
      age: 40,
      yearsInNps: 3,
      totalCorpus: 600000,
      scenario: 'premature',
    });
    expect(ineligible.isEligible).toBe(false);
    expect(ineligible.eligibilityReason).toContain('at least 5 years');

    const eligible = evaluateNpsExit({
      age: 45,
      yearsInNps: 7,
      totalCorpus: 1000000,
      scenario: 'premature',
    });
    expect(eligible.isEligible).toBe(true);
    expect(eligible.lumpSumPercentage).toBe(20);
    expect(eligible.annuityPercentage).toBe(80);
    expect(eligible.lumpSumAmount).toBe(200000);
    expect(eligible.annuityAmount).toBe(800000);
  });
});
