import { describe, it, expect } from "vitest";
import { GRIEVANCE_CATEGORIES, INITIAL_TICKETS, GrievanceTicket } from "@/lib/grievanceService";

describe("grievanceWorkflow", () => {
  it("defines appropriate SLA days for each grievance category", () => {
    const contributionSla = GRIEVANCE_CATEGORIES.find((c) => c.id === "contribution_delay");
    expect(contributionSla?.slaDays).toBe(3);

    const withdrawalSla = GRIEVANCE_CATEGORIES.find((c) => c.id === "withdrawal_claim");
    expect(withdrawalSla?.slaDays).toBe(14);
  });

  it("filters tickets accurately by PRAN and ticket token ID", () => {
    const queryPran = "110084923819";
    const filteredByPran = INITIAL_TICKETS.filter((t) => t.pran.includes(queryPran));
    expect(filteredByPran.length).toBeGreaterThanOrEqual(1);

    const queryToken = "CGMS-2026-NPS-8140";
    const filteredByToken = INITIAL_TICKETS.filter((t) => t.ticketId.includes(queryToken));
    expect(filteredByToken.length).toBe(1);
    expect(filteredByToken[0].status).toBe("In Progress");
  });

  it("ensures each ticket contains valid CRA entity and resolution information", () => {
    INITIAL_TICKETS.forEach((ticket) => {
      expect(["Protean CRA", "KFintech CRA"]).toContain(ticket.craEntity);
      expect(["Open", "In Progress", "Resolved"]).toContain(ticket.status);
      expect(ticket.turnaroundDays).toBeGreaterThan(0);
    });
  });
});
