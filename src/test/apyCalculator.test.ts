import { describe, it, expect } from "vitest";
import { compareApyAndNps, APY_SLABS } from "@/lib/apyCalculator";

describe("apyCalculator", () => {
  it("calculates APY vs NPS comparison correctly for age 30", () => {
    const res = compareApyAndNps(30, 1000);
    expect(res.entryAge).toBe(30);
    expect(res.npsProjectedCorpus).toBeGreaterThan(0);
    expect(res.npsProjectedMonthlyPension).toBeGreaterThan(0);
    expect(res.apyGuaranteedPension).toBeGreaterThanOrEqual(1000);
  });

  it("clamps entry age between 18 and 39 (APY eligibility limit)", () => {
    expect(compareApyAndNps(15, 500).entryAge).toBe(18);
    expect(compareApyAndNps(45, 500).entryAge).toBe(39);
  });

  it("contains all 5 statutory APY pension slabs", () => {
    expect(APY_SLABS.length).toBe(5);
    const pensions = APY_SLABS.map((s) => s.monthlyPension);
    expect(pensions).toEqual([1000, 2000, 3000, 4000, 5000]);
  });
});
