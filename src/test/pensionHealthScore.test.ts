import { describe, it, expect } from "vitest";
import { calculatePensionHealthScore } from "@/lib/pensionHealthScore";

describe("pensionHealthScore", () => {
  it("computes high health score for disciplined high contributor", () => {
    const res = calculatePensionHealthScore({
      currentAge: 30,
      monthlySalary: 60000,
      monthlyNpsContribution: 10000, // ~16.6% savings rate
      currentCorpus: 500000,
    });

    expect(res.score).toBeGreaterThanOrEqual(70);
    expect(["Good", "Excellent"]).toContain(res.rating);
    expect(res.savingsRate).toBeGreaterThan(15);
  });

  it("identifies under-prepared profile with 'Needs Attention' or 'Fair'", () => {
    const res = calculatePensionHealthScore({
      currentAge: 50,
      monthlySalary: 80000,
      monthlyNpsContribution: 1000, // ~1.2% savings rate
      currentCorpus: 50000,
    });

    expect(res.score).toBeLessThan(60);
    expect(["Needs Attention", "Fair"]).toContain(res.rating);
    expect(res.tips.length).toBeGreaterThan(0);
  });

  it("clamps score strictly within 10 to 100", () => {
    const min = calculatePensionHealthScore({
      currentAge: 59,
      monthlySalary: 100000,
      monthlyNpsContribution: 0,
      currentCorpus: 0,
    });
    expect(min.score).toBeGreaterThanOrEqual(10);
    expect(min.score).toBeLessThanOrEqual(100);
  });
});
