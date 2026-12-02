export type CraProvider = 'Protean (NSDL)' | 'KFintech' | 'CAMS';

export interface CraFeeSchedule {
  provider: CraProvider;
  pranOpeningFee: number; // e-PRAN opening charge (₹)
  annualMaintenanceFee: number; // AMC per year (₹)
  transactionFee: number; // Financial transaction fee (₹)
}

export const CRA_FEE_SCHEDULES: CraFeeSchedule[] = [
  {
    provider: 'Protean (NSDL)',
    pranOpeningFee: 39.36,
    annualMaintenanceFee: 57.63,
    transactionFee: 3.36,
  },
  {
    provider: 'KFintech',
    pranOpeningFee: 39.36,
    annualMaintenanceFee: 57.63,
    transactionFee: 3.36,
  },
  {
    provider: 'CAMS',
    pranOpeningFee: 39.0,
    annualMaintenanceFee: 57.0,
    transactionFee: 3.3,
  },
];

export interface AnnualChargesInput {
  provider: CraProvider;
  annualContribution: number;
  contributionsPerYear: number;
  channel: 'eNPS' | 'POP';
}

export interface AnnualChargesResult {
  provider: CraProvider;
  craAnnualMaintenance: number;
  craTransactionCharges: number;
  popContributionCharge: number; // 0.25% to 0.50% for POP, min ₹30, max ₹25,000; 0.20% for eNPS (capped)
  gst18Percent: number;
  totalAnnualFees: number;
  effectiveFeePercentage: number;
}

export function calculateAnnualNpsCharges(input: AnnualChargesInput): AnnualChargesResult {
  const schedule = CRA_FEE_SCHEDULES.find((s) => s.provider === input.provider) || CRA_FEE_SCHEDULES[0];

  const craAnnualMaintenance = schedule.annualMaintenanceFee;
  const craTransactionCharges = Number((schedule.transactionFee * input.contributionsPerYear).toFixed(2));

  // eNPS charge ~0.20% (min ₹15, max ₹10,000), POP charge ~0.50% (min ₹30, max ₹25,000)
  let popContributionCharge = 0;
  if (input.annualContribution > 0) {
    if (input.channel === 'eNPS') {
      popContributionCharge = Math.min(10000, Math.max(15, input.annualContribution * 0.002));
    } else {
      popContributionCharge = Math.min(25000, Math.max(30, input.annualContribution * 0.005));
    }
  }
  popContributionCharge = Number(popContributionCharge.toFixed(2));

  const subtotal = craAnnualMaintenance + craTransactionCharges + popContributionCharge;
  const gst18Percent = Number((subtotal * 0.18).toFixed(2));
  const totalAnnualFees = Number((subtotal + gst18Percent).toFixed(2));
  const effectiveFeePercentage =
    input.annualContribution > 0
      ? Number(((totalAnnualFees / input.annualContribution) * 100).toFixed(3))
      : 0;

  return {
    provider: schedule.provider,
    craAnnualMaintenance,
    craTransactionCharges,
    popContributionCharge,
    gst18Percent,
    totalAnnualFees,
    effectiveFeePercentage,
  };
}
