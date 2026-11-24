import { describe, it, expect } from "vitest";
import { searchGlossary, NPS_GLOSSARY } from "@/lib/npsGlossary";

describe("npsGlossary", () => {
  it("searches terms by acronym", () => {
    const results = searchGlossary("PRAN");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].term).toContain("Permanent Retirement Account Number");
  });

  it("filters terms by category", () => {
    const taxTerms = searchGlossary("", "tax");
    expect(taxTerms.length).toBeGreaterThanOrEqual(2);
    taxTerms.forEach((t) => expect(t.category).toBe("tax"));
  });

  it("returns all terms when query is empty and category is all", () => {
    const all = searchGlossary("", "all");
    expect(all.length).toBe(NPS_GLOSSARY.length);
  });
});
