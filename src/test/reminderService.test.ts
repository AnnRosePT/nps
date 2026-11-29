import { describe, it, expect } from 'vitest';
import { evaluateNpsAccountStatus } from '../lib/reminderService';

describe('reminderService', () => {
  it('correctly reports compliance when Tier-I contribution is ₹1,000 or more', () => {
    const status = evaluateNpsAccountStatus({
      contributedSoFar: 2500,
      accountType: 'Tier-I',
      currentDate: new Date('2026-11-20'),
    });

    expect(status.financialYear).toBe('FY 2026-27');
    expect(status.isCompliant).toBe(true);
    expect(status.shortfallAmount).toBe(0);
    expect(status.minimumRequired).toBe(1000);
  });

  it('detects shortfall and flags non-compliance when contributions are below ₹1,000', () => {
    const status = evaluateNpsAccountStatus({
      contributedSoFar: 400,
      accountType: 'Tier-I',
      currentDate: new Date('2026-11-20'),
    });

    expect(status.isCompliant).toBe(false);
    expect(status.shortfallAmount).toBe(600);
    expect(status.penaltyIfFrozen).toBe(100);
    expect(status.daysRemainingInFY).toBeGreaterThan(0);
  });

  it('marks Tier-II as compliant with ₹0 mandatory minimum', () => {
    const status = evaluateNpsAccountStatus({
      contributedSoFar: 0,
      accountType: 'Tier-II',
      currentDate: new Date('2026-11-20'),
    });

    expect(status.isCompliant).toBe(true);
    expect(status.shortfallAmount).toBe(0);
  });
});
