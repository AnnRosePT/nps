import { describe, it, expect } from "vitest";
import { calculateTier2Comparison } from "@/lib/tier2Calculator";

describe("tier2Calculator", () => {
  it("calculates Tier-II outperformance over standard Bank FD", () => {
    const res = calculateTier2Comparison({
      initialDeposit: 50000,
      monthlyDeposit: 5000,
      durationYears: 5,
      expectedReturnRate: 10.5,
      bankFdRate: 7.0,
    });

    const totalInvested = 50000 + 5000 * 5 * 12; // 350,000
    expect(res.totalDeposited).toBe(totalInvested);
    expect(res.tier2FinalValue).toBeGreaterThan(res.fdFinalValue);
    expect(res.outperformance).toBe(res.tier2FinalValue - res.fdFinalValue);
    expect(res.outperformancePercent).toBeGreaterThan(0);
    expect(res.yearlyProgression.length).toBe(5);
  });

  it("handles lump-sum only investments (zero monthly deposit)", () => {
    const res = calculateTier2Comparison({
      initialDeposit: 100000,
      monthlyDeposit: 0,
      durationYears: 3,
      expectedReturnRate: 10,
      bankFdRate: 7,
    });

    expect(res.totalDeposited).toBe(100000);
    expect(res.tier2FinalValue).toBeGreaterThan(100000);
    expect(res.fdFinalValue).toBeGreaterThan(100000);
    expect(res.tier2FinalValue).toBeGreaterThan(res.fdFinalValue);
  });

  it("handles SIP only investments (zero initial deposit)", () => {
    const res = calculateTier2Comparison({
      initialDeposit: 0,
      monthlyDeposit: 10000,
      durationYears: 2,
      expectedReturnRate: 11,
      bankFdRate: 6.5,
    });

    expect(res.totalDeposited).toBe(240000);
    expect(res.tier2InterestEarned).toBeGreaterThan(0);
    expect(res.fdInterestEarned).toBeGreaterThan(0);
  });

  it("clamps duration years between 1 and 25", () => {
    const low = calculateTier2Comparison({
      initialDeposit: 1000,
      monthlyDeposit: 1000,
      durationYears: 0,
    });
    expect(low.durationYears).toBe(1);

    const high = calculateTier2Comparison({
      initialDeposit: 1000,
      monthlyDeposit: 1000,
      durationYears: 50,
    });
    expect(high.durationYears).toBe(25);
  });
});
