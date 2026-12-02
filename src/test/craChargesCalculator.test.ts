import { describe, it, expect } from 'vitest';
import { calculateAnnualNpsCharges, CRA_FEE_SCHEDULES } from '../lib/craChargesCalculator';

describe('craChargesCalculator', () => {
  it('provides schedules for all three PFRDA-regulated CRAs', () => {
    expect(CRA_FEE_SCHEDULES.length).toBe(3);
  });

  it('computes lower annual fees for eNPS channel compared to POP channel', () => {
    const enps = calculateAnnualNpsCharges({
      provider: 'Protean (NSDL)',
      annualContribution: 100000,
      contributionsPerYear: 12,
      channel: 'eNPS',
    });

    const pop = calculateAnnualNpsCharges({
      provider: 'Protean (NSDL)',
      annualContribution: 100000,
      contributionsPerYear: 12,
      channel: 'POP',
    });

    expect(enps.popContributionCharge).toBe(200);
    expect(pop.popContributionCharge).toBe(500);
    expect(enps.totalAnnualFees).toBeLessThan(pop.totalAnnualFees);
    expect(enps.effectiveFeePercentage).toBeLessThan(0.5);
  });

  it('caps POP charges at ₹25,000 for very large deposits', () => {
    const highDeposit = calculateAnnualNpsCharges({
      provider: 'KFintech',
      annualContribution: 10000000, // 1 Cr
      contributionsPerYear: 1,
      channel: 'POP',
    });

    expect(highDeposit.popContributionCharge).toBe(25000);
  });
});
