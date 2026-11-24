/**
 * PFRDA Official Frequently Asked Questions (FAQ) Knowledge Database
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'contribution' | 'tax' | 'withdrawal';
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'who-can-join',
    category: 'general',
    question: 'Who can open an NPS account in India?',
    answer: 'Any citizen of India (resident or non-resident, NRI/OCI) aged between 18 and 70 years as on the date of submission of the application can open an NPS account.',
  },
  {
    id: 'min-contribution',
    category: 'contribution',
    question: 'What is the minimum annual contribution required in NPS?',
    answer: 'For a Tier-I account, the minimum initial deposit is ₹500, with a required annual minimum contribution of ₹1,000. There is no maximum limit on contributions.',
  },
  {
    id: 'partial-withdrawal-rules',
    category: 'withdrawal',
    question: 'Under what circumstances can I make a partial withdrawal before age 60?',
    answer: 'Subscribers who have been in NPS for at least 3 years can withdraw up to 25% of their own contributions for specified purposes: children’s higher education or marriage, purchase/construction of a residential house, or treatment of specified critical illnesses.',
  },
  {
    id: 'annuity-compulsory',
    category: 'withdrawal',
    question: 'Is annuity purchase compulsory upon reaching age 60?',
    answer: 'Yes, a minimum of 40% of the accumulated corpus must be converted into an annuity for lifelong monthly pension. Up to 60% can be withdrawn as a 100% tax-free lump sum. However, if the total corpus is ₹5 Lakhs or less, the subscriber can withdraw 100% as a lump sum.',
  },
  {
    id: 'tax-exemption-80ccd',
    category: 'tax',
    question: 'Can I claim deductions under Section 80CCD(1B) if I have already exhausted the ₹1.5 Lakh 80C limit?',
    answer: 'Yes! Section 80CCD(1B) provides an exclusive additional deduction of up to ₹50,000 for NPS contributions over and above the ₹1.5 Lakh limit under Section 80CCE.',
  },
];

export function searchFaqs(query: string, category?: string): FaqItem[] {
  const q = query.trim().toLowerCase();
  return FAQ_DATA.filter((item) => {
    const matchesCat = !category || category === 'all' || item.category === category;
    const matchesQuery = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}
