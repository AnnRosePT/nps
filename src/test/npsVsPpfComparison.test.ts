import { describe, it, expect } from 'vitest';
import { compareRetirementInstruments } from '../lib/npsVsPpfComparison';

describe('npsVsPpfComparison', () => {
  it('compares NPS Tier-I, PPF, and EPF/VPF compounding over 20 years', () => {
    const summary = compareRetirementInstruments({
      monthlyContribution: 10000,
      investmentYears: 20,
    });

    expect(summary.results.length).toBe(3);
    expect(summary.highestCorpusInstrument).toBe('NPS (Tier-I)');
    expect(summary.npsExtraWealthOverPpf).toBeGreaterThan(1500000);

    const nps = summary.results.find((r) => r.instrument === 'NPS (Tier-I)');
    const ppf = summary.results.find((r) => r.instrument === 'PPF');
    expect(nps!.projectedCorpus).toBeGreaterThan(ppf!.projectedCorpus);
  });
});
