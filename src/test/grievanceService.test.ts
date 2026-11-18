import { describe, it, expect } from "vitest";
import {
  validatePran,
  submitGrievance,
  GRIEVANCE_CATEGORIES,
  INITIAL_TICKETS,
} from "@/lib/grievanceService";

describe("grievanceService", () => {
  describe("validatePran", () => {
    it("accepts valid 12-digit PRAN strings", () => {
      expect(validatePran("110084923819")).toBe(true);
      expect(validatePran("123456789012")).toBe(true);
    });

    it("rejects non-numeric or incorrect length strings", () => {
      expect(validatePran("11008492381")).toBe(false); // 11 digits
      expect(validatePran("1100849238190")).toBe(false); // 13 digits
      expect(validatePran("11008492381A")).toBe(false); // alphabetic
      expect(validatePran("")).toBe(false);
    });
  });

  describe("submitGrievance", () => {
    it("successfully creates a new ticket when input is valid", () => {
      const res = submitGrievance({
        pran: "110084923819",
        category: "contribution_delay",
        craEntity: "Protean CRA",
        description: "Contribution not reflected in the portfolio after 4 working days.",
      });

      expect(res.success).toBe(true);
      expect(res.ticket).toBeDefined();
      expect(res.ticket?.status).toBe("Open");
      expect(res.ticket?.ticketId).toContain("CGMS-2026-NPS-");
      expect(res.ticket?.turnaroundDays).toBe(3);
    });

    it("rejects when description is too short", () => {
      const res = submitGrievance({
        pran: "110084923819",
        category: "kyc_mismatch",
        craEntity: "Protean CRA",
        description: "Help me",
      });

      expect(res.success).toBe(false);
      expect(res.message).toContain("at least 10 characters");
    });
  });

  describe("metadata", () => {
    it("has 5 official PFRDA grievance categories", () => {
      expect(GRIEVANCE_CATEGORIES.length).toBe(5);
      expect(INITIAL_TICKETS.length).toBeGreaterThanOrEqual(2);
    });
  });
});
