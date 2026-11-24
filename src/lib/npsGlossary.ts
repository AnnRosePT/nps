/**
 * Comprehensive NPS & PFRDA Glossary Engine
 * Curates statutory terms, acronyms, and legal definitions for pension subscribers.
 */

export interface GlossaryTerm {
  term: string;
  acronym?: string;
  category: 'account' | 'regulator' | 'investment' | 'tax';
  definition: string;
}

export const NPS_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Permanent Retirement Account Number',
    acronym: 'PRAN',
    category: 'account',
    definition: 'A unique 12-digit identification number assigned to every NPS subscriber that remains portable across jobs and locations throughout India.',
  },
  {
    term: 'Central Recordkeeping Agency',
    acronym: 'CRA',
    category: 'regulator',
    definition: 'Agencies (Protean, KFintech) authorized by PFRDA to record, maintain subscriber accounts, calculate NAVs, and process transactions.',
  },
  {
    term: 'Pension Fund Regulatory and Development Authority',
    acronym: 'PFRDA',
    category: 'regulator',
    definition: 'The statutory apex regulatory body established by the Government of India to regulate and promote the pension sector.',
  },
  {
    term: 'Point of Presence',
    acronym: 'POP',
    category: 'regulator',
    definition: 'Authorized financial institutions, banks, or NBFCs registered with PFRDA to facilitate subscriber enrollment and contribution collection.',
  },
  {
    term: 'Pension Fund Manager',
    acronym: 'PFM',
    category: 'investment',
    definition: 'Institutions (like SBI, LIC, HDFC, ICICI) approved by PFRDA to manage subscriber investment assets across equity, corporate bonds, and govt securities.',
  },
  {
    term: 'Annuity Service Provider',
    acronym: 'ASP',
    category: 'investment',
    definition: 'Life insurance companies registered with IRDAI and empaneled with PFRDA to disburse monthly pensions against accumulated corpus.',
  },
  {
    term: 'Net Asset Value',
    acronym: 'NAV',
    category: 'investment',
    definition: 'The value per unit of an NPS pension fund scheme, computed at the end of each business day based on the market price of portfolio assets.',
  },
  {
    term: 'Section 80CCD(1B)',
    category: 'tax',
    definition: 'Exclusive Income Tax deduction of up to ₹50,000 for self-contributions to NPS Tier-I, over and above the ₹1.5 Lakh limit of Section 80C.',
  },
  {
    term: 'Section 80CCD(2)',
    category: 'tax',
    definition: 'Tax exemption for employer contributions to employee NPS (up to 10% of basic for private sector, 14% for government), with no upper ceiling.',
  },
  {
    term: 'Auto Choice (Lifecycle Fund)',
    acronym: 'LC',
    category: 'investment',
    definition: 'An automated portfolio allocation option (LC75, LC50, LC25) that systematically shifts asset exposure from equity to debt as the subscriber ages.',
  },
];

export function searchGlossary(query: string, category?: string): GlossaryTerm[] {
  const q = query.trim().toLowerCase();
  return NPS_GLOSSARY.filter((item) => {
    const matchesCategory = !category || category === 'all' || item.category === category;
    const matchesQuery =
      !q ||
      item.term.toLowerCase().includes(q) ||
      (item.acronym && item.acronym.toLowerCase().includes(q)) ||
      item.definition.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}
