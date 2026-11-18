/**
 * NPS Grievance Redressal (CGMS / PFRDA Ombudsman) Service
 * Facilitates filing, validating, and tracking complaints across
 * Central Recordkeeping Agencies (Protean / KFintech) and Pension Fund Managers.
 */

export type GrievanceCategory =
  | 'contribution_delay'
  | 'pran_card_dispatch'
  | 'tier2_activation'
  | 'withdrawal_claim'
  | 'kyc_mismatch';

export interface GrievanceTicket {
  ticketId: string;
  pran: string;
  category: GrievanceCategory;
  categoryLabel: string;
  craEntity: 'Protean CRA' | 'KFintech CRA';
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  filedDate: string;
  turnaroundDays: number;
  resolutionNote?: string;
}

export const GRIEVANCE_CATEGORIES: { id: GrievanceCategory; label: string; slaDays: number }[] = [
  { id: 'contribution_delay', label: 'Contribution Credit Delay (T+2 SLA)', slaDays: 3 },
  { id: 'pran_card_dispatch', label: 'Physical e-PRAN Card Dispatch Delay', slaDays: 7 },
  { id: 'tier2_activation', label: 'Tier-II Account Activation Issue', slaDays: 5 },
  { id: 'withdrawal_claim', label: 'Partial or Maturity Withdrawal Processing', slaDays: 14 },
  { id: 'kyc_mismatch', label: 'Name / Date of Birth / Bank Details Mismatch', slaDays: 5 },
];

export const INITIAL_TICKETS: GrievanceTicket[] = [
  {
    ticketId: 'CGMS-2026-NPS-9021',
    pran: '110084923819',
    category: 'contribution_delay',
    categoryLabel: 'Contribution Credit Delay (T+2 SLA)',
    craEntity: 'Protean CRA',
    description: 'Monthly contribution of ₹5,000 debited on 1st Nov was not credited in unit ledger.',
    status: 'Resolved',
    filedDate: '03 Nov 2026',
    turnaroundDays: 3,
    resolutionNote: 'Units allotted with retroactive NAV as on 2nd Nov 2026.',
  },
  {
    ticketId: 'CGMS-2026-NPS-8140',
    pran: '110048291047',
    category: 'withdrawal_claim',
    categoryLabel: 'Partial or Maturity Withdrawal Processing',
    craEntity: 'Protean CRA',
    description: 'Applied for 25% partial withdrawal for higher education.',
    status: 'In Progress',
    filedDate: '12 Nov 2026',
    turnaroundDays: 14,
    resolutionNote: 'Document verification completed by Nodal Office; payout queued for processing.',
  },
];

export function validatePran(pran: string): boolean {
  const clean = pran.trim();
  return /^\d{12}$/.test(clean);
}

export function generateTicketId(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CGMS-2026-NPS-${random}`;
}

export function submitGrievance(input: {
  pran: string;
  category: GrievanceCategory;
  craEntity: 'Protean CRA' | 'KFintech CRA';
  description: string;
}): { success: boolean; ticket?: GrievanceTicket; message: string } {
  if (!validatePran(input.pran)) {
    return { success: false, message: 'Invalid PRAN. Must be a 12-digit numeric identifier.' };
  }
  if (!input.description.trim() || input.description.trim().length < 10) {
    return { success: false, message: 'Please provide a descriptive reason (at least 10 characters).' };
  }

  const categoryConfig = GRIEVANCE_CATEGORIES.find((c) => c.id === input.category);
  const ticket: GrievanceTicket = {
    ticketId: generateTicketId(),
    pran: input.pran.trim(),
    category: input.category,
    categoryLabel: categoryConfig ? categoryConfig.label : 'General Grievance',
    craEntity: input.craEntity,
    description: input.description.trim(),
    status: 'Open',
    filedDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    turnaroundDays: categoryConfig ? categoryConfig.slaDays : 7,
  };

  return {
    success: true,
    ticket,
    message: `Grievance registered successfully with Token #${ticket.ticketId}.`,
  };
}
