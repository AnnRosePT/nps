import { describe, it, expect } from 'vitest';
import { calculateSlwSchedule } from '../lib/slwCalculator';

describe('slwCalculator', () => {
  it('computes monthly SLW payout and generates yearly depletion schedule ending near zero', () => {
    const res = calculateSlwSchedule({
      lumpSumCorpus: 1200000, // 12 Lakhs
      withdrawalYears: 10,
      expectedAnnualReturn: 8,
      frequency: 'monthly',
    });

    expect(res.payoutsPerYear).toBe(12);
    expect(res.periodicPayout).toBeGreaterThan(14000);
    expect(res.totalPayoutReceived).toBeGreaterThan(1200000);
    expect(res.totalReturnsDuringSlw).toBeGreaterThan(500000);
    expect(res.schedule.length).toBe(10);
    expect(res.schedule[9].closingBalance).toBeLessThanOrEqual(50);
  });

  it('handles 0% return gracefully without NaN', () => {
    const res = calculateSlwSchedule({
      lumpSumCorpus: 1200000,
      withdrawalYears: 10,
      expectedAnnualReturn: 0,
      frequency: 'annually',
    });

    expect(res.payoutsPerYear).toBe(1);
    expect(res.periodicPayout).toBe(120000);
    expect(res.totalReturnsDuringSlw).toBe(0);
    expect(res.schedule[9].closingBalance).toBe(0);
  });
});
