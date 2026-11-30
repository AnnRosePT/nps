export interface PfrdaCircular {
  id: string;
  circularNumber: string;
  title: string;
  category: 'Exit & Withdrawal' | 'Investment' | 'Grievance & CRA' | 'Intermediary';
  issueDate: string;
  summary: string;
  keyHighlights: string[];
}

export const PFRDA_CIRCULARS: PfrdaCircular[] = [
  {
    id: 'pfrda-2024-exit-rules',
    circularNumber: 'PFRDA/2024/02/REG-EXIT',
    title: 'Master Circular on Exit and Withdrawals under the National Pension System',
    category: 'Exit & Withdrawal',
    issueDate: '2024-01-12',
    summary: 'Comprehensive guidelines consolidating normal retirement exit, premature exit, annuity purchase, and partial withdrawal norms.',
    keyHighlights: [
      '60% of total corpus is tax-free lump-sum at normal exit (age 60).',
      'Remaining 40% mandatory annuity purchase from empanelled ASPs.',
      'Partial withdrawal allowed up to 25% of own contributions after 3 continuous years.',
      'Corpus under ₹5,00,000 can be withdrawn 100% as lump-sum without mandatory annuity.'
    ],
  },
  {
    id: 'pfrda-2023-investment-caps',
    circularNumber: 'PFRDA/2023/18/INV-MGMT',
    title: 'Revised Investment Guidelines for Pension Fund Managers',
    category: 'Investment',
    issueDate: '2023-08-25',
    summary: 'Asset allocation boundaries for Schemes E, C, G, and A under Active Choice and Auto Choice.',
    keyHighlights: [
      'Maximum equity ceiling of 75% for private sector up to age 50.',
      'Alternative Investment Funds (Scheme A) restricted to 5% prudential cap.',
      'Fund management expense ratio capped strictly at 0.09% of AUM.',
      'Auto Choice life-cycle matrices (LC75, LC50, LC25) mandatory rebalancing on subscriber birthday.'
    ],
  },
  {
    id: 'pfrda-2023-cgms-sla',
    circularNumber: 'PFRDA/2023/09/CGMS-SLA',
    title: 'Turnaround Time (TAT) and Escalation Protocols for Central Grievance Management System',
    category: 'Grievance & CRA',
    issueDate: '2023-04-18',
    summary: 'Defines resolution windows and Ombudsman escalation workflows for customer complaints.',
    keyHighlights: [
      'Standard grievance resolution SLA is 30 calendar days across CRAs.',
      'Automatic escalation to PFRDA Ombudsman if unresolved within statutory TAT.',
      'CRAs required to provide digital token tracking via SMS and email.'
    ],
  },
];

export function getCircularsByCategory(category?: string): PfrdaCircular[] {
  if (!category || category === 'All') return PFRDA_CIRCULARS;
  return PFRDA_CIRCULARS.filter(c => c.category === category);
}

export function searchCirculars(query: string): PfrdaCircular[] {
  const lower = query.toLowerCase().trim();
  if (!lower) return PFRDA_CIRCULARS;
  return PFRDA_CIRCULARS.filter(
    c =>
      c.title.toLowerCase().includes(lower) ||
      c.circularNumber.toLowerCase().includes(lower) ||
      c.summary.toLowerCase().includes(lower) ||
      c.keyHighlights.some(h => h.toLowerCase().includes(lower))
  );
}
