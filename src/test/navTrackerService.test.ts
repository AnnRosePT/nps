import { describe, it, expect } from 'vitest';
import { getSchemesByAssetClass, getTopPerformingScheme, PFM_NAV_RECORDS } from '../lib/navTrackerService';

describe('navTrackerService', () => {
  it('returns schemes filtered by Asset Class', () => {
    const equitySchemes = getSchemesByAssetClass('E');
    expect(equitySchemes.length).toBeGreaterThan(0);
    expect(equitySchemes.every(s => s.assetClass === 'E')).toBe(true);

    const gSecSchemes = getSchemesByAssetClass('G');
    expect(gSecSchemes.length).toBeGreaterThan(0);
    expect(gSecSchemes.every(s => s.assetClass === 'G')).toBe(true);
  });

  it('determines the top performing scheme for a given period', () => {
    const topEquity5Y = getTopPerformingScheme('E', '5Y');
    expect(topEquity5Y).toBeDefined();
    expect(topEquity5Y?.pfmName).toBe('HDFC Pension Management');
    expect(topEquity5Y?.cagr5Y).toBe(15.2);
  });

  it('verifies all schemes comply with PFRDA expense ratio cap (< 0.09%)', () => {
    for (const scheme of PFM_NAV_RECORDS) {
      expect(scheme.expenseRatio).toBeLessThanOrEqual(0.09);
    }
  });
});
