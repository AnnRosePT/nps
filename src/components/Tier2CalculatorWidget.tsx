import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PiggyBank, TrendingUp, Unlock, Landmark, Sparkles, ArrowRight } from 'lucide-react';
import { calculateTier2Comparison } from '@/lib/tier2Calculator';
import { formatINR, formatCompactINR } from '@/lib/utils';

export function Tier2CalculatorWidget() {
  const [initialDeposit, setInitialDeposit] = useState(25000);
  const [monthlyDeposit, setMonthlyDeposit] = useState(5000);
  const [years, setYears] = useState(5);
  const [riskReturn, setRiskReturn] = useState('10.5');

  const comparison = useMemo(() => {
    return calculateTier2Comparison({
      initialDeposit,
      monthlyDeposit,
      durationYears: years,
      expectedReturnRate: Number(riskReturn),
      bankFdRate: 7.0,
    });
  }, [initialDeposit, monthlyDeposit, years, riskReturn]);

  const chartData = comparison.yearlyProgression.map((item) => ({
    name: `Yr ${item.year}`,
    'NPS Tier-II': item.tier2Value,
    'Bank FD (7%)': item.fdValue,
    Invested: item.invested,
  }));

  return (
    <div className="space-y-6">
      {/* Key Advantages Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 flex items-center gap-3">
          <Unlock className="h-5 w-5 text-primary shrink-0" />
          <div>
            <div className="text-xs font-bold text-foreground">Zero Lock-in Period</div>
            <div className="text-[11px] text-muted-foreground">Withdraw anytime with zero penalty</div>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 flex items-center gap-3">
          <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <div className="text-xs font-bold text-foreground">Market-Linked Growth</div>
            <div className="text-[11px] text-muted-foreground">Up to 75% equity for compounding</div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 flex items-center gap-3">
          <PiggyBank className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
          <div>
            <div className="text-xs font-bold text-foreground">Lowest Management Cost</div>
            <div className="text-[11px] text-muted-foreground">Just ~0.09% AUM expense ratio</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="gov-card space-y-5">
          <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            Investment Parameters
          </h3>

          <div className="space-y-1.5">
            <Label htmlFor="initial-deposit" className="text-xs font-semibold">Initial Lump-Sum (₹)</Label>
            <Input
              id="initial-deposit"
              type="number"
              value={initialDeposit}
              onChange={(e) => setInitialDeposit(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="monthly-deposit" className="text-xs font-semibold">Monthly Contribution (₹)</Label>
            <Input
              id="monthly-deposit"
              type="number"
              value={monthlyDeposit}
              onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <Label className="text-xs font-semibold">Investment Horizon</Label>
              <span className="text-xs font-bold text-primary">{years} {years === 1 ? 'Year' : 'Years'}</span>
            </div>
            <Slider
              min={1}
              max={20}
              step={1}
              value={[years]}
              onValueChange={([val]) => setYears(val)}
              className="pt-2"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="risk-return" className="text-xs font-semibold">Tier-II Asset Allocation Choice</Label>
            <Select value={riskReturn} onValueChange={setRiskReturn}>
              <SelectTrigger id="risk-return" className="text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8.5">Conservative (High Debt - ~8.5%)</SelectItem>
                <SelectItem value="10.5">Moderate Balanced (~10.5%)</SelectItem>
                <SelectItem value="12.0">Aggressive Equity (~12.0%)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results & Comparison Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="gov-card text-center">
              <span className="text-xs text-muted-foreground block">Total Invested</span>
              <span className="text-xl font-bold text-foreground mt-1 block">
                {formatINR(comparison.totalDeposited)}
              </span>
            </div>

            <div className="gov-card text-center border-primary/30">
              <span className="text-xs text-primary font-semibold block">NPS Tier-II Value</span>
              <span className="text-xl font-bold text-primary mt-1 block">
                {formatINR(comparison.tier2FinalValue)}
              </span>
              <span className="text-[11px] text-success block font-medium">
                +{formatINR(comparison.tier2InterestEarned)} gains
              </span>
            </div>

            <div className="gov-card text-center">
              <span className="text-xs text-muted-foreground block">Bank FD Value (7%)</span>
              <span className="text-xl font-bold text-muted-foreground mt-1 block">
                {formatINR(comparison.fdFinalValue)}
              </span>
              <span className="text-[11px] text-muted-foreground block">
                +{formatINR(comparison.fdInterestEarned)} gains
              </span>
            </div>
          </div>

          {/* Outperformance callout */}
          <div className="rounded-xl border border-success/30 bg-success/10 p-3.5 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-success shrink-0" />
              <div>
                <span className="font-semibold text-foreground">Tier-II Wealth Advantage: </span>
                <span className="text-muted-foreground text-xs">
                  Generates <span className="font-bold text-success">{formatINR(comparison.outperformance)}</span> more than a standard bank deposit ({comparison.outperformancePercent}% higher).
                </span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="gov-card">
            <h4 className="font-semibold text-sm mb-3 text-foreground">Yearly Wealth Accumulation Progression</h4>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 88%)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(value: number) => [formatINR(value), '']} contentStyle={{ borderRadius: '0.75rem' }} />
                  <Legend />
                  <Bar dataKey="NPS Tier-II" fill="hsl(214, 80%, 32%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Bank FD (7%)" fill="hsl(214, 20%, 65%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Invested" fill="hsl(142, 71%, 35%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
