import { describe, it, expect } from 'vitest';
import { calculateCorporateNps } from '../lib/corporateNpsService';

describe('corporateNpsService', () => {
  it('calculates 10% employer contribution for private sector employees', () => {
    const result = calculateCorporateNps({
      basicMonthlySalary: 100000,
      sector: 'private',
      taxSlabPercentage: 30,
    });

    expect(result.eligibleCapPercentage).toBe(10);
    expect(result.monthlyContribution).toBe(10000);
    expect(result.annualContribution).toBe(120000);
    expect(result.annualTaxSaved).toBe(36000); // 30% of 1,20,000
    expect(result.effectiveCostToEmployee).toBe(84000);
    expect(result.taxRegimeApplicability).toContain('BOTH Old and New');
  });

  it('calculates 14% employer contribution for government employees', () => {
    const result = calculateCorporateNps({
      basicMonthlySalary: 80000,
      daMonthlySalary: 20000, // Basic + DA = 1,00,000
      sector: 'government',
      taxSlabPercentage: 20,
    });

    expect(result.eligibleCapPercentage).toBe(14);
    expect(result.monthlyContribution).toBe(14000);
    expect(result.annualContribution).toBe(168000);
    expect(result.annualTaxSaved).toBe(33600); // 20% of 1,68,000
  });
});
