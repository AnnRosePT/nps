/**
 * PFRDA-Empanelled Annuity Service Provider (ASP) Engine
 * Models life annuity options, monthly payouts, and return-of-purchase-price (ROP).
 */

export interface AnnuityOption {
  id: string;
  title: string;
  description: string;
  rate: number; // Annual annuity percentage rate
  monthlyPension: number;
  annualPension: number;
  returnOfCapital: boolean;
  spouseCoverage: boolean;
}

export interface AspProvider {
  id: string;
  name: string;
  rating: string;
  marketShare: string;
  claimSettlementRatio: string;
}

export const ASP_PROVIDERS: AspProvider[] = [
  { id: 'lic', name: 'Life Insurance Corporation of India (LIC)', rating: 'AAA', marketShare: '42%', claimSettlementRatio: '98.5%' },
  { id: 'sbi', name: 'SBI Life Insurance Co. Ltd.', rating: 'AAA', marketShare: '24%', claimSettlementRatio: '97.8%' },
  { id: 'hdfc', name: 'HDFC Life Insurance Co. Ltd.', rating: 'AAA', marketShare: '18%', claimSettlementRatio: '99.3%' },
  { id: 'icici', name: 'ICICI Prudential Life Insurance', rating: 'AAA', marketShare: '11%', claimSettlementRatio: '98.9%' },
  { id: 'max', name: 'Max Life Insurance Co. Ltd.', rating: 'AA+', marketShare: '5%', claimSettlementRatio: '99.5%' },
];

/**
 * Calculates annuity payouts for standard PFRDA annuity schemes.
 */
export function calculateAnnuityOptions(annuityCorpus: number, subscriberAge = 60): AnnuityOption[] {
  const corpus = Math.max(0, annuityCorpus);

  // Age adjustment factor: older entry age yields slightly higher annuity rate
  const ageBonus = Math.max(0, (subscriberAge - 60) * 0.1);

  const baseRateWithoutRop = 7.2 + ageBonus;
  const baseRateWithRop = 6.4 + ageBonus;
  const baseRateJointLife = 6.0 + ageBonus;

  const makeOption = (
    id: string,
    title: string,
    desc: string,
    rate: number,
    returnOfCapital: boolean,
    spouseCoverage: boolean
  ): AnnuityOption => {
    const annualPension = Math.round((corpus * rate) / 100);
    const monthlyPension = Math.round(annualPension / 12);
    return {
      id,
      title,
      description: desc,
      rate: Number(rate.toFixed(2)),
      monthlyPension,
      annualPension,
      returnOfCapital,
      spouseCoverage,
    };
  };

  return [
    makeOption(
      'life_without_rop',
      'Life Annuity without Return of Capital',
      'Highest monthly pension for life. Pension ceases on death with no payout to nominee.',
      baseRateWithoutRop,
      false,
      false
    ),
    makeOption(
      'life_with_rop',
      'Life Annuity with Return of Capital (ROP)',
      'Most popular choice. Lifelong pension; 100% purchase price returned to nominee upon demise.',
      baseRateWithRop,
      true,
      false
    ),
    makeOption(
      'joint_life_rop',
      'Joint Life Annuity with 100% to Spouse & ROP',
      'Pension continues to spouse after subscriber demise. Full capital returned to nominee thereafter.',
      baseRateJointLife,
      true,
      true
    ),
  ];
}
