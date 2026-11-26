import { describe, it, expect } from "vitest";
import { evaluatePortfolioBalance } from "@/lib/portfolioRebalancer";

describe("portfolioRebalancer", () => {
  it("suggests reducing equity if exposure is excessive for age", () => {
    const res = evaluatePortfolioBalance(
      { equity: 75, corporateDebt: 15, governmentBonds: 10, alternativeAssets: 0 },
      55 // At age 55, recommended equity is ~45%
    );

    expect(res.isBalanced).toBe(false);
    expect(res.actionRequired).toBe("Reduce Equity Exposure");
    expect(res.equityDeviation).toBeGreaterThan(10);
  });

  it("marks age-appropriate portfolio as optimal", () => {
    const res = evaluatePortfolioBalance(
      { equity: 65, corporateDebt: 20, governmentBonds: 15, alternativeAssets: 0 },
      30 // At age 30, recommended equity is 70% (deviation 5% <= 10%)
    );

    expect(res.isBalanced).toBe(true);
    expect(res.actionRequired).toBe("Portfolio Optimal");
  });
});
