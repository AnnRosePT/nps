export interface AccountStatusCheck {
  financialYear: string;
  contributedSoFar: number;
  minimumRequired: number;
  isCompliant: boolean;
  shortfallAmount: number;
  daysRemainingInFY: number;
  penaltyIfFrozen: number;
}

export function evaluateNpsAccountStatus(params: {
  contributedSoFar: number;
  accountType?: 'Tier-I' | 'Tier-II';
  currentDate?: Date;
}): AccountStatusCheck {
  const now = params.currentDate || new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-indexed, 2 = March

  // In India, Financial Year starts April 1 (month 3) and ends March 31 (month 2 of next year)
  let fyEndYear = currentMonth >= 3 ? currentYear + 1 : currentYear;
  const fyStartYear = fyEndYear - 1;
  const fyString = `FY ${fyStartYear}-${String(fyEndYear).slice(-2)}`;

  const fyEndDate = new Date(fyEndYear, 2, 31, 23, 59, 59); // March 31
  const diffTime = fyEndDate.getTime() - now.getTime();
  const daysRemainingInFY = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const isTier2 = params.accountType === 'Tier-II';
  const minimumRequired = isTier2 ? 0 : 1000;
  const isCompliant = params.contributedSoFar >= minimumRequired;
  const shortfallAmount = Math.max(0, minimumRequired - params.contributedSoFar);
  const penaltyIfFrozen = 100; // PFRDA standard ₹100 penalty fee to unfreeze

  return {
    financialYear: fyString,
    contributedSoFar: params.contributedSoFar,
    minimumRequired,
    isCompliant,
    shortfallAmount,
    daysRemainingInFY,
    penaltyIfFrozen,
  };
}
