import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CalendarClock, Sparkles } from 'lucide-react';
import { calculateSlwSchedule, SlwFrequency } from '@/lib/slwCalculator';
import { formatINR } from '@/lib/utils';

export const SlwPlannerWidget: React.FC = () => {
  const [lumpSumCorpus, setLumpSumCorpus] = useState(3000000); // 30 Lakhs
  const [withdrawalYears, setWithdrawalYears] = useState(15);
  const [expectedReturn, setExpectedReturn] = useState(8);
  const [frequency, setFrequency] = useState<SlwFrequency>('monthly');

  const result = calculateSlwSchedule({
    lumpSumCorpus,
    withdrawalYears,
    expectedAnnualReturn: expectedReturn,
    frequency,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Systematic Lump Sum Withdrawal (SLW) Planner</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Phase out your 60% tax-free NPS corpus between ages 60 and 75 while earning compounding returns
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-primary border-primary/30 text-xs">
            <Sparkles className="w-3.5 h-3.5 mr-1" /> PFRDA SLW Framework
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="slwCorpus">60% Lump Sum Corpus (₹)</Label>
            <Input
              id="slwCorpus"
              type="number"
              value={lumpSumCorpus}
              onChange={(e) => setLumpSumCorpus(Number(e.target.value) || 0)}
              step={100000}
            />
          </div>
          <div>
            <Label htmlFor="slwYears">Payout Horizon (Years)</Label>
            <Input
              id="slwYears"
              type="number"
              value={withdrawalYears}
              onChange={(e) => setWithdrawalYears(Math.min(15, Math.max(1, Number(e.target.value) || 1)))}
              min={1}
              max={15}
            />
          </div>
          <div>
            <Label htmlFor="slwReturn">Expected Yield (% p.a.)</Label>
            <Input
              id="slwReturn"
              type="number"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value) || 0)}
              step={0.5}
              min={0}
              max={15}
            />
          </div>
          <div>
            <Label>Payout Frequency</Label>
            <div className="flex gap-1.5 mt-1">
              {(['monthly', 'quarterly', 'annually'] as SlwFrequency[]).map((freq) => (
                <Button
                  key={freq}
                  size="sm"
                  variant={frequency === freq ? 'default' : 'outline'}
                  className="flex-1 text-xs capitalize px-2"
                  onClick={() => setFrequency(freq)}
                >
                  {freq === 'monthly' ? 'Mo' : freq === 'quarterly' ? 'Qtr' : 'Yr'}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground capitalize">{frequency} SLW Payout</span>
            <p className="text-2xl font-bold text-primary">{formatINR(result.periodicPayout)}</p>
            <p className="text-[11px] text-muted-foreground">{result.payoutsPerYear} payouts/year</p>
          </div>

          <div className="p-4 rounded-xl border bg-emerald-500/5 border-emerald-500/20 space-y-1">
            <span className="text-xs text-muted-foreground">Total Phased Cashflow</span>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatINR(result.totalPayoutReceived)}
            </p>
            <p className="text-[11px] text-emerald-600/80">Over {withdrawalYears} years</p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Extra Post-Retirement Yield</span>
            <p className="text-2xl font-bold">{formatINR(result.totalReturnsDuringSlw)}</p>
            <p className="text-[11px] text-muted-foreground">Earned on remaining balance</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
