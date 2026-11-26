import { describe, it, expect } from "vitest";
import { calculatePartialWithdrawal } from "@/lib/withdrawalCalculator";

describe("withdrawalCalculator", () => {
  it("allows partial withdrawal when tenure >= 3 years and prior withdrawals < 3", () => {
    const res = calculatePartialWithdrawal({
      subscriptionTenureYears: 5,
      ownTotalContributions: 400000,
      priorWithdrawalsCount: 1,
      reason: "higher_education",
    });

    expect(res.isEligible).toBe(true);
    expect(res.maxWithdrawableAmount).toBe(100000); // 25% of 400k
    expect(res.remainingAllowedWithdrawals).toBe(2);
  });

  it("rejects when subscription tenure is less than 3 years", () => {
    const res = calculatePartialWithdrawal({
      subscriptionTenureYears: 2,
      ownTotalContributions: 200000,
      priorWithdrawalsCount: 0,
      reason: "house_purchase",
    });

    expect(res.isEligible).toBe(false);
    expect(res.maxWithdrawableAmount).toBe(0);
    expect(res.rejectionReason).toContain("minimum of 3 years");
  });

  it("rejects when lifetime maximum 3 withdrawals are exhausted", () => {
    const res = calculatePartialWithdrawal({
      subscriptionTenureYears: 10,
      ownTotalContributions: 800000,
      priorWithdrawalsCount: 3,
      reason: "medical_critical_illness",
    });

    expect(res.isEligible).toBe(false);
    expect(res.remainingAllowedWithdrawals).toBe(0);
    expect(res.rejectionReason).toContain("Maximum limit of 3");
  });
});
