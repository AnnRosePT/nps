import { describe, it, expect } from 'vitest';
import { evaluateKycCompliance, DEFAULT_KYC_CHECKLIST } from '../lib/kycChecklistService';

describe('kycChecklistService', () => {
  it('computes pending mandatory items and completion percentage accurately', () => {
    const summary = evaluateKycCompliance(DEFAULT_KYC_CHECKLIST);
    expect(summary.totalItems).toBe(6);
    expect(summary.completedItems).toBe(3);
    expect(summary.completionPercentage).toBe(50);
    expect(summary.mandatoryPendingCount).toBe(2);
    expect(summary.isFullyCompliant).toBe(false);
  });

  it('marks account fully compliant when all mandatory items are completed', () => {
    const allMandatoryDone = DEFAULT_KYC_CHECKLIST.map((item) =>
      item.mandatory ? { ...item, completed: true } : item
    );
    const summary = evaluateKycCompliance(allMandatoryDone);

    expect(summary.mandatoryPendingCount).toBe(0);
    expect(summary.isFullyCompliant).toBe(true);
    expect(summary.completionPercentage).toBe(83); // 5 of 6 items
  });
});
