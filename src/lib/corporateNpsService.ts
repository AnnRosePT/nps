export type SectorType = 'private' | 'government';

export interface CorporateNpsInput {
  basicMonthlySalary: number;
  daMonthlySalary?: number;
  sector: SectorType;
  taxSlabPercentage: number; // e.g., 30 for 30% slab
  optedPercentage?: number; // defaults to max eligible (10% or 14%)
}

export interface CorporateNpsBenefit {
  eligibleCapPercentage: number;
  monthlyContribution: number;
  annualContribution: number;
  annualTaxSaved: number;
  effectiveCostToEmployee: number;
  taxRegimeApplicability: string;
}

export function calculateCorporateNps(input: CorporateNpsInput): CorporateNpsBenefit {
  const basicPlusDa = input.basicMonthlySalary + (input.daMonthlySalary || 0);
  const maxCap = input.sector === 'government' ? 14 : 10;
  const chosenPercent = Math.min(input.optedPercentage ?? maxCap, maxCap);

  const monthlyContribution = Math.round((basicPlusDa * chosenPercent) / 100);
  const annualContribution = monthlyContribution * 12;

  // Capped at ₹7,50,000 under Section 17(2)(vii)
  const effectiveAnnualContribution = Math.min(annualContribution, 750000);
  const annualTaxSaved = Math.round((effectiveAnnualContribution * input.taxSlabPercentage) / 100);
  const effectiveCostToEmployee = annualContribution - annualTaxSaved;

  return {
    eligibleCapPercentage: maxCap,
    monthlyContribution,
    annualContribution,
    annualTaxSaved,
    effectiveCostToEmployee,
    taxRegimeApplicability: 'Applicable in BOTH Old and New Tax Regimes (No 80C or 80CCD(1B) limit)',
  };
}
