/**
 * Annuity & Lump-Sum Taxation Rules Engine
 * Evaluates Section 10(12A) and Section 10(13A) exemptions under Income Tax Act.
 */

export interface TaxExemptionRule {
  component: 'lump_sum_60' | 'annuity_purchase_40' | 'monthly_annuity_pension' | 'tier2_withdrawal';
  taxability: 'Tax-Free' | 'Taxable as Income' | 'Capital Gains';
  legalSection: string;
  notes: string;
}

export const ANNUITY_TAX_RULES: TaxExemptionRule[] = [
  {
    component: 'lump_sum_60',
    taxability: 'Tax-Free',
    legalSection: 'Section 10(12A)',
    notes: 'Up to 60% of total accumulated corpus withdrawn upon maturity is 100% exempt from income tax.',
  },
  {
    component: 'annuity_purchase_40',
    taxability: 'Tax-Free',
    legalSection: 'Section 80CCD(5)',
    notes: 'The amount utilized to purchase an annuity contract is exempt from tax at the time of purchase.',
  },
  {
    component: 'monthly_annuity_pension',
    taxability: 'Taxable as Income',
    legalSection: 'Section 17(1)(ii)',
    notes: 'Monthly annuity payouts are treated as salary income and taxed according to subscriber applicable income slab.',
  },
  {
    component: 'tier2_withdrawal',
    taxability: 'Capital Gains',
    legalSection: 'Section 112 / Section 111A',
    notes: 'Withdrawals from Tier-II account are subject to capital gains taxation based on holding duration and asset class.',
  },
];

export function getTaxRule(component: TaxExemptionRule['component']): TaxExemptionRule {
  return ANNUITY_TAX_RULES.find((r) => r.component === component)!;
}
