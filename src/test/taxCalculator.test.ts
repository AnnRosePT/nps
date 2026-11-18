import { describe, it, expect } from "vitest";
import { calculateTaxSavings } from "@/lib/taxCalculator";

describe("taxCalculator", () => {
  it("computes 80CCD(1B) deduction capped at ₹50,000", () => {
    const res = calculateTaxSavings({
      annualIncome: 1200000,
      basicSalary: 600000,
      npsSelfContribution: 50000,
      employerContributionPercent: 0,
      otherDeductions80C: 150000,
    });

    expect(res.eligible80CCD1B).toBe(50000);
    expect(res.totalTaxSavingsNPS).toBeGreaterThan(0);
  });

  it("applies 80CCD(2) employer contribution deduction under both regimes", () => {
    const res = calculateTaxSavings({
      annualIncome: 1500000,
      basicSalary: 800000,
      npsSelfContribution: 50000,
      employerContributionPercent: 10, // 80,000
    });

    expect(res.eligible80CCD2).toBe(80000);
    // New regime taxable income: 15,00,000 - (75,000 std ded + 80,000 80CCD2) = 13,45,000
    expect(res.taxableIncomeNew).toBe(1500000 - (75000 + 80000));
  });

  it("handles government employee 14% employer contribution under 80CCD(2)", () => {
    const res = calculateTaxSavings({
      annualIncome: 1800000,
      basicSalary: 1000000,
      npsSelfContribution: 50000,
      employerContributionPercent: 14, // 1,40,000
    });

    expect(res.eligible80CCD2).toBe(140000);
  });

  it("recommends New Regime when deductions in Old Regime are low", () => {
    const res = calculateTaxSavings({
      annualIncome: 1000000,
      basicSalary: 500000,
      npsSelfContribution: 10000,
      employerContributionPercent: 0,
      otherDeductions80C: 0,
    });

    expect(res.recommendedRegime).toBe("New Regime");
    expect(res.taxPayableNew).toBeLessThanOrEqual(res.taxPayableOld);
  });

  it("handles zero tax under 87A rebate for income below threshold", () => {
    const res = calculateTaxSavings({
      annualIncome: 650000,
      basicSalary: 300000,
      npsSelfContribution: 20000,
      employerContributionPercent: 0,
    });

    expect(res.taxPayableNew).toBe(0);
  });
});
