import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Receipt, ShieldCheck } from 'lucide-react';
import { calculateAnnualNpsCharges, CRA_FEE_SCHEDULES, CraProvider } from '@/lib/craChargesCalculator';
import { formatINR } from '@/lib/utils';

export const CraChargesComparisonWidget: React.FC = () => {
  const [annualContribution, setAnnualContribution] = useState(50000);
  const [contributionsPerYear, setContributionsPerYear] = useState(12);
  const [channel, setChannel] = useState<'eNPS' | 'POP'>('eNPS');
  const [selectedProvider, setSelectedProvider] = useState<CraProvider>('Protean (NSDL)');

  const activeResult = calculateAnnualNpsCharges({
    provider: selectedProvider,
    annualContribution,
    contributionsPerYear,
    channel,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Receipt className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS CRA & Transaction Fee Calculator</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Compare annual maintenance charges (AMC) and eNPS vs POP deposit fees
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Lowest Cost Retirement Plan
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="craAnnualDep">Annual Deposit (₹)</Label>
            <Input
              id="craAnnualDep"
              type="number"
              value={annualContribution}
              onChange={(e) => setAnnualContribution(Number(e.target.value) || 0)}
              step={5000}
            />
          </div>
          <div>
            <Label htmlFor="craTxCount">Deposits / Year</Label>
            <Input
              id="craTxCount"
              type="number"
              value={contributionsPerYear}
              onChange={(e) => setContributionsPerYear(Math.max(1, Number(e.target.value) || 1))}
              min={1}
              max={24}
            />
          </div>
          <div>
            <Label>CRA Provider</Label>
            <select
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-xs mt-1"
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value as CraProvider)}
            >
              {CRA_FEE_SCHEDULES.map((s) => (
                <option key={s.provider} value={s.provider}>
                  {s.provider}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Contribution Channel</Label>
            <div className="flex gap-2 mt-1">
              {(['eNPS', 'POP'] as const).map((ch) => (
                <Button
                  key={ch}
                  size="sm"
                  variant={channel === ch ? 'default' : 'outline'}
                  className="flex-1 text-xs"
                  onClick={() => setChannel(ch)}
                >
                  {ch}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl border bg-card space-y-1">
            <span className="text-[11px] text-muted-foreground">CRA Annual AMC</span>
            <p className="text-lg font-bold">₹{activeResult.craAnnualMaintenance.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-xl border bg-card space-y-1">
            <span className="text-[11px] text-muted-foreground">{channel} Deposit Fee</span>
            <p className="text-lg font-bold">₹{activeResult.popContributionCharge.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-xl border bg-card space-y-1">
            <span className="text-[11px] text-muted-foreground">GST (18%) + Tx</span>
            <p className="text-lg font-bold">
              ₹{(activeResult.gst18Percent + activeResult.craTransactionCharges).toFixed(2)}
            </p>
          </div>
          <div className="p-3 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-[11px] text-muted-foreground">Total Annual Fee</span>
            <p className="text-lg font-bold text-primary">
              {formatINR(Math.round(activeResult.totalAnnualFees))}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {activeResult.effectiveFeePercentage}% of contribution
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
