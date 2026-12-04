export interface RetirementInstrumentResult {
  instrument: 'NPS (Tier-I)' | 'PPF' | 'EPF / VPF';
  annualInvestment: number;
  assumedRate: number;
  projectedCorpus: number;
  totalInvested: number;
  wealthGained: number;
  taxAdvantageNote: string;
}

export interface InstrumentComparisonSummary {
  years: number;
  results: RetirementInstrumentResult[];
  highestCorpusInstrument: string;
  npsExtraWealthOverPpf: number;
}

/**
 * Compares long-term wealth compounding across NPS Tier-I (default 10% market-linked),
 * PPF (7.1% sovereign fixed), and EPF/VPF (8.25% fixed) over a chosen investment horizon.
 */
export function compareRetirementInstruments(params: {
  monthlyContribution: number;
  investmentYears: number;
  npsReturnRate?: number;
  ppfRate?: number;
  epfRate?: number;
}): InstrumentComparisonSummary {
  const {
    monthlyContribution,
    investmentYears,
    npsReturnRate = 10.0,
    ppfRate = 7.1,
    epfRate = 8.25,
  } = params;

  const annualInvestment = Math.max(0, monthlyContribution) * 12;
  const totalInvested = annualInvestment * Math.max(1, investmentYears);

  const calcSipCorpus = (annualRatePct: number) => {
    const r = annualRatePct / 100 / 12;
    const n = Math.max(1, investmentYears) * 12;
    if (r === 0) return Math.round(monthlyContribution * n);
    return Math.round(monthlyContribution * ((Math.pow(1 + r, n) - 1) / r) * (1 + r));
  };

  const npsCorpus = calcSipCorpus(npsReturnRate);
  const ppfCorpus = calcSipCorpus(ppfRate);
  const epfCorpus = calcSipCorpus(epfRate);

  const results: RetirementInstrumentResult[] = [
    {
      instrument: 'NPS (Tier-I)',
      annualInvestment,
      assumedRate: npsReturnRate,
      projectedCorpus: npsCorpus,
      totalInvested,
      wealthGained: Math.max(0, npsCorpus - totalInvested),
      taxAdvantageNote: 'Extra ₹50,000 deduction u/s 80CCD(1B) + 80CCD(2) in New Regime',
    },
    {
      instrument: 'PPF',
      annualInvestment,
      assumedRate: ppfRate,
      projectedCorpus: ppfCorpus,
      totalInvested,
      wealthGained: Math.max(0, ppfCorpus - totalInvested),
      taxAdvantageNote: 'EEE Exempt up to ₹1.5L/year u/s 80C (Old Regime only)',
    },
    {
      instrument: 'EPF / VPF',
      annualInvestment,
      assumedRate: epfRate,
      projectedCorpus: epfCorpus,
      totalInvested,
      wealthGained: Math.max(0, epfCorpus - totalInvested),
      taxAdvantageNote: 'Tax-free interest up to ₹2.5L/year employee contribution u/s 80C',
    },
  ];

  const sorted = [...results].sort((a, b) => b.projectedCorpus - a.projectedCorpus);

  return {
    years: investmentYears,
    results,
    highestCorpusInstrument: sorted[0].instrument,
    npsExtraWealthOverPpf: npsCorpus - ppfCorpus,
  };
}
