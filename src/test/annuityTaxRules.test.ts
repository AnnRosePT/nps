import { describe, it, expect } from "vitest";
import { getTaxRule, ANNUITY_TAX_RULES } from "@/lib/annuityTaxRules";

describe("annuityTaxRules", () => {
  it("marks 60% lump sum as 100% Tax-Free under Section 10(12A)", () => {
    const rule = getTaxRule("lump_sum_60");
    expect(rule.taxability).toBe("Tax-Free");
    expect(rule.legalSection).toContain("10(12A)");
  });

  it("marks monthly annuity payouts as taxable under applicable slab", () => {
    const rule = getTaxRule("monthly_annuity_pension");
    expect(rule.taxability).toBe("Taxable as Income");
  });
});
