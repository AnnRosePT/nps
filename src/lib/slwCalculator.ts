export type SlwFrequency = 'monthly' | 'quarterly' | 'annually';

export interface SlwInput {
  lumpSumCorpus: number;
  withdrawalYears: number; // e.g., from age 60 to 75 (max 15 years)
  expectedAnnualReturn: number; // % e.g., 8
  frequency: SlwFrequency;
}

export interface SlwYearSchedule {
  year: number;
  openingBalance: number;
  totalWithdrawnInYear: number;
  interestEarned: number;
  closingBalance: number;
}

export interface SlwResult {
  periodicPayout: number;
  payoutsPerYear: number;
  totalPayoutReceived: number;
  totalReturnsDuringSlw: number;
  schedule: SlwYearSchedule[];
}

/**
 * Calculates Systematic Lump Sum Withdrawal (SLW) phased payouts
 * for the 60% NPS lump-sum corpus after retirement (ages 60-75).
 */
export function calculateSlwSchedule(input: SlwInput): SlwResult {
  const { lumpSumCorpus, withdrawalYears, expectedAnnualReturn, frequency } = input;
  const payoutsPerYear = frequency === 'monthly' ? 12 : frequency === 'quarterly' ? 4 : 1;
  const totalPeriods = Math.max(1, withdrawalYears * payoutsPerYear);
  const r = expectedAnnualReturn / 100 / payoutsPerYear;

  let periodicPayout = 0;
  if (r === 0) {
    periodicPayout = lumpSumCorpus / totalPeriods;
  } else {
    // Ordinary annuity payout formula: P * r / (1 - (1 + r)^-n)
    periodicPayout = (lumpSumCorpus * r) / (1 - Math.pow(1 + r, -totalPeriods));
  }

  let balance = lumpSumCorpus;
  const schedule: SlwYearSchedule[] = [];
  let totalWithdrawn = 0;

  for (let yr = 1; yr <= withdrawalYears; yr++) {
    const openingBalance = balance;
    let withdrawnThisYear = 0;
    let interestThisYear = 0;

    for (let p = 0; p < payoutsPerYear; p++) {
      const interest = balance * r;
      interestThisYear += interest;
      balance += interest;
      const actualPayout = Math.min(balance, periodicPayout);
      balance -= actualPayout;
      withdrawnThisYear += actualPayout;
    }

    totalWithdrawn += withdrawnThisYear;
    schedule.push({
      year: yr,
      openingBalance: Math.round(openingBalance),
      totalWithdrawnInYear: Math.round(withdrawnThisYear),
      interestEarned: Math.round(interestThisYear),
      closingBalance: Math.max(0, Math.round(balance)),
    });
  }

  return {
    periodicPayout: Math.round(periodicPayout),
    payoutsPerYear,
    totalPayoutReceived: Math.round(totalWithdrawn),
    totalReturnsDuringSlw: Math.max(0, Math.round(totalWithdrawn - lumpSumCorpus)),
    schedule,
  };
}
