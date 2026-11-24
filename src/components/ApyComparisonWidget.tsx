import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, TrendingUp, AlertTriangle, Scale } from 'lucide-react';
import { compareApyAndNps } from '@/lib/apyCalculator';
import { formatINR } from '@/lib/utils';

export function ApyComparisonWidget() {
  const [entryAge, setEntryAge] = useState(25);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);

  const comparison = useMemo(() => {
    return compareApyAndNps(entryAge, monthlyContribution);
  }, [entryAge, monthlyContribution]);

  return (
    <div className="gov-card space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Atal Pension Yojana (APY) vs. NPS Calculator
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Compare government-guaranteed APY pension with market-linked NPS returns.
          </p>
        </div>
        <Badge variant="outline" className="text-xs">Age Limit: 18 - 40</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <Label className="text-xs font-semibold">Entry Age</Label>
            <span className="text-xs font-bold text-primary">{entryAge} Years</span>
          </div>
          <Slider min={18} max={39} step={1} value={[entryAge]} onValueChange={([v]) => setEntryAge(v)} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="apy-contrib" className="text-xs font-semibold">Monthly Contribution (₹)</Label>
          <Input
            id="apy-contrib"
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
            className="text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="rounded-xl border border-border p-4 bg-card space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-sm">Atal Pension Yojana (APY)</span>
            <Badge variant="secondary" className="text-[10px]">Govt Guaranteed</Badge>
          </div>
          <div className="text-2xl font-bold text-foreground">{formatINR(comparison.apyGuaranteedPension)}/mo</div>
          <p className="text-xs text-muted-foreground">Fixed pension of max ₹5,000/mo. No equity exposure.</p>
        </div>

        <div className="rounded-xl border border-primary/30 p-4 bg-primary/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-sm text-primary">National Pension System (NPS)</span>
            <Badge className="bg-primary text-xs">Market-Linked</Badge>
          </div>
          <div className="text-2xl font-bold text-primary">{formatINR(comparison.npsProjectedMonthlyPension)}/mo</div>
          <p className="text-xs text-muted-foreground">
            Projected Corpus: <span className="font-semibold text-foreground">{formatINR(comparison.npsProjectedCorpus)}</span> (up to 75% equity).
          </p>
        </div>
      </div>
    </div>
  );
}
