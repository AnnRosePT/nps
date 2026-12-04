import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, AlertTriangle } from 'lucide-react';
import { calculateInflationImpact } from '@/lib/inflationCalculator';
import { formatINR } from '@/lib/utils';

export const InflationImpactWidget: React.FC = () => {
  const [monthlyPension, setMonthlyPension] = useState(75000);
  const [yearsToRet, setYearsToRet] = useState(20);
  const [inflationRate, setInflationRate] = useState(6);

  const result = calculateInflationImpact({
    monthlyPensionNominal: monthlyPension,
    yearsToRetirement: yearsToRet,
    annualInflationRate: inflationRate,
    postRetirementYears: 10,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingDown className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Inflation & Real Purchasing Power Estimator</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Understand what your future monthly NPS pension will buy in today’s money
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-amber-600 border-amber-400 bg-amber-50 dark:bg-amber-950/20 text-xs">
            Erosion: {result.erosionPercentageAtRetirement}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="infPension">Projected Monthly Pension (₹)</Label>
            <Input
              id="infPension"
              type="number"
              value={monthlyPension}
              onChange={(e) => setMonthlyPension(Number(e.target.value) || 0)}
              step={5000}
            />
          </div>
          <div>
            <Label htmlFor="infYears">Years to Retirement</Label>
            <Input
              id="infYears"
              type="number"
              value={yearsToRet}
              onChange={(e) => setYearsToRet(Math.max(0, Number(e.target.value) || 0))}
              min={0}
              max={45}
            />
          </div>
          <div>
            <Label htmlFor="infRate">Expected Inflation (% p.a.)</Label>
            <Input
              id="infRate"
              type="number"
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value) || 0)}
              step={0.5}
              min={0}
              max={15}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground">Today’s Value at Age 60</span>
            <p className="text-2xl font-bold text-primary">
              {formatINR(result.realPurchasingPowerAtRetirement)}
            </p>
            <p className="text-[11px] text-muted-foreground">Real monthly purchasing power</p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Today’s Value 10 Yrs Later</span>
            <p className="text-2xl font-bold">
              {formatINR(result.realPurchasingPowerMidRetirement)}
            </p>
            <p className="text-[11px] text-muted-foreground">Mid-retirement real value</p>
          </div>

          <div className="p-4 rounded-xl border bg-amber-500/5 border-amber-500/20 space-y-1">
            <span className="text-xs text-muted-foreground">Target Step-Up Multiplier</span>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {result.requiredNominalCorpusMultiplier}x
            </p>
            <p className="text-[11px] text-muted-foreground">To preserve current lifestyle</p>
          </div>
        </div>

        <div className="p-3 bg-muted/40 rounded-xl border text-xs flex items-start gap-2 text-muted-foreground">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Beat Inflation with SIP Step-Up:</strong> At {inflationRate}% annual inflation over {yearsToRet} years, a fixed pension loses {result.erosionPercentageAtRetirement}% of its buying power. Increase your annual NPS contribution by 8-10% yearly to stay ahead.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
