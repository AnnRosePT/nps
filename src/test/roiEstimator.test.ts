import { describe, it, expect } from "vitest";
import { calculateNpsRoi } from "@/lib/roiEstimator";

describe("roiEstimator", () => {
  it("calculates exact CAGR and absolute gains for 5 year holding", () => {
    const res = calculateNpsRoi({
      initialInvestment: 100000,
      finalPortfolioValue: 161051, // ~10% CAGR
      durationYears: 5,
    });

    expect(res.cagrPercent).toBeCloseTo(10.0, 1);
    expect(res.gainAmount).toBe(61051);
    expect(res.absoluteReturnPercent).toBeCloseTo(61.05, 1);
  });

  it("handles negative returns cleanly without crashing", () => {
    const res = calculateNpsRoi({
      initialInvestment: 100000,
      finalPortfolioValue: 80000,
      durationYears: 2,
    });

    expect(res.gainAmount).toBe(-20000);
    expect(res.cagrPercent).toBeLessThan(0);
  });
});
