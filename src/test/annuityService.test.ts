import { describe, it, expect } from "vitest";
import { calculateAnnuityOptions, ASP_PROVIDERS } from "@/lib/annuityService";

describe("annuityService", () => {
  it("calculates 3 standard PFRDA annuity schemes correctly", () => {
    const corpus = 2000000; // ₹20 Lakhs
    const options = calculateAnnuityOptions(corpus, 60);

    expect(options.length).toBe(3);
    const withoutRop = options.find((o) => o.id === "life_without_rop");
    const withRop = options.find((o) => o.id === "life_with_rop");
    const jointLife = options.find((o) => o.id === "joint_life_rop");

    expect(withoutRop?.monthlyPension).toBeGreaterThan(withRop?.monthlyPension ?? 0);
    expect(withRop?.monthlyPension).toBeGreaterThan(jointLife?.monthlyPension ?? 0);
    expect(withRop?.returnOfCapital).toBe(true);
    expect(jointLife?.spouseCoverage).toBe(true);
  });

  it("adjusts annuity rate upwards for older entry age", () => {
    const at60 = calculateAnnuityOptions(1000000, 60)[0];
    const at65 = calculateAnnuityOptions(1000000, 65)[0];

    expect(at65.rate).toBeGreaterThan(at60.rate);
    expect(at65.monthlyPension).toBeGreaterThan(at60.monthlyPension);
  });

  it("handles zero corpus without errors", () => {
    const options = calculateAnnuityOptions(0, 60);
    options.forEach((opt) => {
      expect(opt.monthlyPension).toBe(0);
      expect(opt.annualPension).toBe(0);
    });
  });

  it("contains top PFRDA empanelled providers", () => {
    expect(ASP_PROVIDERS.length).toBeGreaterThanOrEqual(4);
    const names = ASP_PROVIDERS.map((p) => p.name);
    expect(names.some((n) => n.includes("LIC"))).toBe(true);
    expect(names.some((n) => n.includes("SBI Life"))).toBe(true);
  });
});
