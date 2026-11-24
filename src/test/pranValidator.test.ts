import { describe, it, expect } from "vitest";
import { formatPran, isValidPranFormat, maskPran } from "@/lib/pranValidator";

describe("pranValidator", () => {
  it("formats 12 digit PRAN with hyphens", () => {
    expect(formatPran("110084923819")).toBe("1100-8492-3819");
  });

  it("validates PRAN format correctly", () => {
    expect(isValidPranFormat("1100-8492-3819")).toBe(true);
    expect(isValidPranFormat("110084923819")).toBe(true);
    expect(isValidPranFormat("1100849238")).toBe(false);
  });

  it("masks PRAN showing only last 4 digits", () => {
    expect(maskPran("110084923819")).toBe("XXXX-XXXX-3819");
  });
});
