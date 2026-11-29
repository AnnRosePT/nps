import { describe, it, expect } from 'vitest';
import { getAccountTypeComparison, evaluateAccountSuitability } from '../lib/accountTypeComparison';

describe('accountTypeComparison', () => {
  it('returns comparison features across Tier-1 and Tier-2 accounts', () => {
    const comparison = getAccountTypeComparison();
    expect(comparison.features.length).toBeGreaterThanOrEqual(5);

    const lockInFeature = comparison.features.find(f => f.featureName === 'Lock-in Period');
    expect(lockInFeature?.tier1).toContain('age 60');
    expect(lockInFeature?.tier2).toContain('No lock-in');
  });

  it('evaluates suitability correctly based on investor goals', () => {
    const retGoal = evaluateAccountSuitability('retirement_tax');
    expect(retGoal.recommendedAccount).toBe('Tier-I');
    expect(retGoal.reason).toContain('80CCD(1B)');

    const liqGoal = evaluateAccountSuitability('liquidity_growth');
    expect(liqGoal.recommendedAccount).toBe('Tier-II');
    expect(liqGoal.reason).toContain('liquidity');

    const bothGoal = evaluateAccountSuitability('both');
    expect(bothGoal.recommendedAccount).toBe('Both Tier-I and Tier-II');
  });
});
