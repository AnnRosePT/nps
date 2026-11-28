import { describe, it, expect } from 'vitest';
import { validateAssetAllocation, simulateSchemeSwitch } from '../lib/schemeSwitchSimulator';

describe('schemeSwitchSimulator', () => {
  it('validates 100% total allocation constraint and 5% cap on Alternative Assets', () => {
    const invalidTotal = validateAssetAllocation({
      equity: 50,
      corporateDebt: 30,
      govtSecurities: 10,
      alternativeAssets: 5,
    }, 30);
    expect(invalidTotal.isValid).toBe(false);
    expect(invalidTotal.errors[0]).toContain('must equal 100%');

    const invalidAlt = validateAssetAllocation({
      equity: 50,
      corporateDebt: 25,
      govtSecurities: 15,
      alternativeAssets: 10,
    }, 30);
    expect(invalidAlt.isValid).toBe(false);
    expect(invalidAlt.errors[0]).toContain('Maximum allowed alternative assets');
  });

  it('enforces age-based equity glide path reduction after age 50', () => {
    const age55Validation = validateAssetAllocation({
      equity: 70,
      corporateDebt: 20,
      govtSecurities: 10,
      alternativeAssets: 0,
    }, 55);
    // At age 55, max equity is 75 - (5 * 2.5) = 62.5%
    expect(age55Validation.isValid).toBe(false);
    expect(age55Validation.errors[0]).toContain('Maximum allowed equity allocation at age 55 is 62.5%');
  });

  it('simulates switch with 0 exit load, 100% tax-free status, and 5-year compounding delta', () => {
    const result = simulateSchemeSwitch({
      currentCorpus: 1000000, // 10 Lakhs
      currentAllocation: { equity: 30, corporateDebt: 40, govtSecurities: 30, alternativeAssets: 0 },
      targetAllocation: { equity: 60, corporateDebt: 25, govtSecurities: 15, alternativeAssets: 0 },
      currentPfm: 'SBI Pension Funds',
      targetPfm: 'HDFC Pension Management',
      switchesThisFiscalYear: 1,
      subscriberAge: 32,
    });

    expect(result.isValid).toBe(true);
    expect(result.isTaxFree).toBe(true);
    expect(result.exitLoad).toBe(0);
    expect(result.allowedSwitchesRemaining).toBe(2);
    expect(result.expectedAnnualReturnNew).toBeGreaterThan(result.expectedAnnualReturnOld);
    expect(result.projectedCorpusNew5Y).toBeGreaterThan(result.projectedCorpusOld5Y);
  });
});
