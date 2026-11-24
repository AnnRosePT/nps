import { describe, it, expect } from "vitest";
import { searchFaqs, FAQ_DATA } from "@/lib/faqData";

describe("faqData", () => {
  it("filters FAQs by category", () => {
    const taxFaqs = searchFaqs("", "tax");
    expect(taxFaqs.length).toBeGreaterThan(0);
    taxFaqs.forEach((f) => expect(f.category).toBe("tax"));
  });

  it("searches FAQs by keyword query", () => {
    const results = searchFaqs("partial withdrawal");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].question).toContain("partial withdrawal");
  });
});
