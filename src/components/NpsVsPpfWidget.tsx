import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Scale, Trophy, Sparkles } from 'lucide-react';
import { compareRetirementInstruments } from '@/lib/npsVsPpfComparison';
import { formatINR } from '@/lib/utils';

export const NpsVsPpfWidget: React.FC = () => {
  const [monthlyContribution, setMonthlyContribution] = useState(10000);
  const [investmentYears, setInvestmentYears] = useState(20);
  const [npsReturnRate, setNpsReturnRate] = useState(10);

  const summary = compareRetirementInstruments({
    monthlyContribution,
    investmentYears,
    npsReturnRate,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS vs. PPF vs. EPF/VPF Wealth Comparator</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Compare long-term market-linked NPS compounding against traditional fixed-income schemes
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs">
            <Trophy className="w-3.5 h-3.5 mr-1" /> Top: {summary.highestCorpusInstrument}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="compMonthly">Monthly Deposit (₹)</Label>
            <Input
              id="compMonthly"
              type="number"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value) || 0)}
              step={1000}
            />
          </div>
          <div>
            <Label htmlFor="compYears">Investment Horizon (Years)</Label>
            <Input
              id="compYears"
              type="number"
              value={investmentYears}
              onChange={(e) => setInvestmentYears(Math.max(1, Number(e.target.value) || 1))}
              min={1}
              max={40}
            />
          </div>
          <div>
            <Label htmlFor="compNpsRate">Assumed NPS Return (% p.a.)</Label>
            <Input
              id="compNpsRate"
              type="number"
              value={npsReturnRate}
              onChange={(e) => setNpsReturnRate(Number(e.target.value) || 0)}
              step={0.5}
              min={5}
              max={15}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summary.results.map((item) => {
            const isWinner = item.instrument === summary.highestCorpusInstrument;
            return (
              <div
                key={item.instrument}
                className={`p-4 rounded-xl border space-y-2 ${
                  isWinner ? 'bg-primary/5 border-primary/30' : 'bg-card'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{item.instrument}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    {item.assumedRate}% p.a.
                  </Badge>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground block">Projected Corpus</span>
                  <p className={`text-xl font-bold ${isWinner ? 'text-primary' : 'text-foreground'}`}>
                    {formatINR(item.projectedCorpus)}
                  </p>
                </div>

                <div className="text-xs text-muted-foreground flex justify-between pt-1 border-t">
                  <span>Wealth Gained:</span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    +{formatINR(item.wealthGained)}
                  </span>
                </div>

                <p className="text-[11px] text-muted-foreground leading-snug pt-1">
                  {item.taxAdvantageNote}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-3 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-500/20 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            Over {investmentYears} years, NPS builds{' '}
            <strong>{formatINR(Math.max(0, summary.npsExtraWealthOverPpf))}</strong> more than PPF while unlocking ₹50,000 extra annual tax deduction u/s 80CCD(1B).
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
