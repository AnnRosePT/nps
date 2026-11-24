import { describe, it, expect } from "vitest";
import { calculateSipStepUp } from "@/lib/sipStepUpCalculator";

describe("sipStepUpCalculator", () => {
  it("shows significant wealth creation from a 10% annual step-up", () => {
    const res = calculateSipStepUp({
      initialMonthlySip: 5000,
      annualStepUpPercent: 10,
      investmentYears: 20,
      expectedAnnualReturn: 10,
    });

    expect(res.totalCorpusStepUp).toBeGreaterThan(res.totalCorpusFlat);
    expect(res.extraWealthGenerated).toBeGreaterThan(0);
    expect(res.multiplier).toBeGreaterThan(1.2);
  });

  it("produces equal output when step-up percent is 0", () => {
    const res = calculateSipStepUp({
      initialMonthlySip: 3000,
      annualStepUpPercent: 0,
      investmentYears: 10,
      expectedAnnualReturn: 10,
    });

    expect(res.totalInvestedFlat).toBe(res.totalInvestedStepUp);
    expect(res.multiplier).toBeCloseTo(1.0, 1);
  });
});
