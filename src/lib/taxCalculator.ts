/**
 * NPS Saathi Tax Benefit & Regime Comparison Engine
 * Computes tax savings under Section 80CCD(1), 80CCD(1B), and 80CCD(2)
 * for both Old and New Income Tax Regimes.
 */

export interface TaxInput {
  annualIncome: number;
  npsSelfContribution: number;   // Under 80CCD(1) + 80CCD(1B)
  basicSalary: number;
  employerContributionPercent: number; // 0, 10 (Private), 14 (Govt)
  otherDeductions80C?: number;   // PPF, ELSS, EPF, etc. (capped at 1.5L)
}

export interface TaxComparisonResult {
  annualIncome: number;
  eligible80CCD1: number;       // Part of 1.5L 80C limit
  eligible80CCD1B: number;      // Exclusive extra 50,000
  eligible80CCD2: number;       // Employer contribution exemption (applicable in both regimes!)
  totalDeductionsOldRegime: number;
  taxableIncomeOld: number;
  taxableIncomeNew: number;
  taxPayableOld: number;
  taxPayableNew: number;
  totalTaxSavingsNPS: number;
  recommendedRegime: 'Old Regime' | 'New Regime';
}

/**
 * Calculates income tax for Old Regime with standard deduction.
 */
function calculateOldRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 250000) return 0;
  let tax = 0;
  if (taxableIncome > 1000000) {
    tax += (taxableIncome - 1000000) * 0.30;
    tax += 500000 * 0.20;
    tax += 250000 * 0.05;
  } else if (taxableIncome > 500000) {
    tax += (taxableIncome - 500000) * 0.20;
    tax += 250000 * 0.05;
  } else {
    tax += (taxableIncome - 250000) * 0.05;
  }

  // Section 87A rebate for taxable income <= 5L in Old Regime
  if (taxableIncome <= 500000) tax = 0;

  // Add 4% health & education cess
  return Math.round(tax * 1.04);
}

/**
 * Calculates income tax for New Regime with standard deduction (₹75,000).
 */
function calculateNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 300000) return 0;
  let tax = 0;

  if (taxableIncome > 1500000) {
    tax += (taxableIncome - 1500000) * 0.30;
    tax += 300000 * 0.20;
    tax += 300000 * 0.15;
    tax += 300000 * 0.10;
    tax += 300000 * 0.05;
  } else if (taxableIncome > 1200000) {
    tax += (taxableIncome - 1200000) * 0.20;
    tax += 300000 * 0.15;
    tax += 300000 * 0.10;
    tax += 300000 * 0.05;
  } else if (taxableIncome > 900000) {
    tax += (taxableIncome - 900000) * 0.15;
    tax += 300000 * 0.10;
    tax += 300000 * 0.05;
  } else if (taxableIncome > 600000) {
    tax += (taxableIncome - 600000) * 0.10;
    tax += 300000 * 0.05;
  } else {
    tax += (taxableIncome - 300000) * 0.05;
  }

  // Section 87A rebate for taxable income <= 7L in New Regime
  if (taxableIncome <= 700000) tax = 0;

  // Add 4% health & education cess
  return Math.round(tax * 1.04);
}

/**
 * Computes tax comparison and NPS exclusive savings across regimes.
 */
export function calculateTaxSavings(input: TaxInput): TaxComparisonResult {
  const { annualIncome, npsSelfContribution, basicSalary, employerContributionPercent, otherDeductions80C = 0 } = input;

  const stdDeductionOld = 50000;
  const stdDeductionNew = 75000;

  // 80CCD(1): max 10% of basic salary or contribution, part of 1.5L pool with other 80C
  const max80CCD1Eligible = Math.min(npsSelfContribution, basicSalary * 0.1);
  const remaining80CLimit = Math.max(0, 150000 - otherDeductions80C);
  const eligible80CCD1 = Math.min(max80CCD1Eligible, remaining80CLimit);

  // 80CCD(1B): exclusive additional deduction up to ₹50,000 for any NPS contribution beyond 80CCD(1)
  const remainingContribution = Math.max(0, npsSelfContribution - eligible80CCD1);
  const eligible80CCD1B = Math.min(50000, remainingContribution > 0 ? remainingContribution : npsSelfContribution);

  // 80CCD(2): Employer contribution up to 10% (corporate) or 14% (govt) of basic salary
  // Eligible under BOTH Old and New Tax Regimes!
  const eligible80CCD2 = Math.round(basicSalary * (employerContributionPercent / 100));

  const totalDeductionsOldRegime = stdDeductionOld + otherDeductions80C + eligible80CCD1 + eligible80CCD1B + eligible80CCD2;
  const taxableIncomeOld = Math.max(0, annualIncome - totalDeductionsOldRegime);

  // In New Regime, only Standard Deduction (₹75k) and 80CCD(2) are deductible
  const totalDeductionsNewRegime = stdDeductionNew + eligible80CCD2;
  const taxableIncomeNew = Math.max(0, annualIncome - totalDeductionsNewRegime);

  const taxPayableOld = calculateOldRegimeTax(taxableIncomeOld);
  const taxPayableNew = calculateNewRegimeTax(taxableIncomeNew);

  // Tax without any NPS deduction to calculate exclusive NPS savings in Old Regime
  const taxableWithoutNpsOld = Math.max(0, annualIncome - (stdDeductionOld + otherDeductions80C));
  const taxWithoutNpsOld = calculateOldRegimeTax(taxableWithoutNpsOld);
  const totalTaxSavingsNPS = Math.max(0, taxWithoutNpsOld - taxPayableOld);

  const recommendedRegime = taxPayableNew <= taxPayableOld ? 'New Regime' : 'Old Regime';

  return {
    annualIncome,
    eligible80CCD1,
    eligible80CCD1B,
    eligible80CCD2,
    totalDeductionsOldRegime,
    taxableIncomeOld,
    taxableIncomeNew,
    taxPayableOld,
    taxPayableNew,
    totalTaxSavingsNPS,
    recommendedRegime,
  };
}
