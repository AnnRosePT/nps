import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowRightLeft, ShieldCheck, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { simulateSchemeSwitch } from '@/lib/schemeSwitchSimulator';
import { formatINR } from '@/lib/utils';

export const SchemeSwitchWidget: React.FC = () => {
  const [corpus, setCorpus] = useState(500000); // 5 Lakhs default
  const [age, setAge] = useState(35);
  const [switchesDone, setSwitchesDone] = useState(1);

  // Target allocations
  const [targetE, setTargetE] = useState(50);
  const [targetC, setTargetC] = useState(30);
  const [targetG, setTargetG] = useState(20);
  const [targetA, setTargetA] = useState(0);

  const simulation = simulateSchemeSwitch({
    currentCorpus: corpus,
    currentAllocation: { equity: 30, corporateDebt: 40, govtSecurities: 30, alternativeAssets: 0 },
    targetAllocation: { equity: targetE, corporateDebt: targetC, govtSecurities: targetG, alternativeAssets: targetA },
    currentPfm: 'SBI Pension Funds',
    targetPfm: 'HDFC Pension Management',
    switchesThisFiscalYear: switchesDone,
    subscriberAge: age,
  });

  const totalAlloc = targetE + targetC + targetG + targetA;

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Scheme Switch & Rebalancing Simulator</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Simulate asset reallocation and Pension Fund Manager (PFM) transfers
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> 100% Tax Free
            </Badge>
            <Badge variant="outline" className="text-blue-600 border-blue-400 bg-blue-50 dark:bg-blue-950/20 text-xs">
              0% Exit Load
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Basic Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="corpusInput">Accumulated Corpus (₹)</Label>
            <Input
              id="corpusInput"
              type="number"
              value={corpus}
              onChange={(e) => setCorpus(Number(e.target.value) || 0)}
              step={50000}
            />
          </div>
          <div>
            <Label htmlFor="ageInput">Subscriber Age</Label>
            <Input
              id="ageInput"
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value) || 0)}
              min={18}
              max={70}
            />
          </div>
          <div>
            <Label htmlFor="switchesInput">Switches Used This Year</Label>
            <Input
              id="switchesInput"
              type="number"
              value={switchesDone}
              onChange={(e) => setSwitchesDone(Number(e.target.value) || 0)}
              min={0}
              max={4}
            />
          </div>
        </div>

        {/* Target Asset Allocation Sliders/Inputs */}
        <div className="bg-muted/40 p-4 rounded-xl space-y-4 border">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-sm">Target Active Choice Allocation</h4>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded ${
                totalAlloc === 100
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-destructive/10 text-destructive'
              }`}
            >
              Total: {totalAlloc}% (Must be 100%)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <Label className="text-xs">Equity (E) %</Label>
              <Input
                type="number"
                value={targetE}
                onChange={(e) => setTargetE(Number(e.target.value) || 0)}
                max={75}
              />
            </div>
            <div>
              <Label className="text-xs">Corp Debt (C) %</Label>
              <Input
                type="number"
                value={targetC}
                onChange={(e) => setTargetC(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <Label className="text-xs">Govt Bonds (G) %</Label>
              <Input
                type="number"
                value={targetG}
                onChange={(e) => setTargetG(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <Label className="text-xs">Alternative (A) %</Label>
              <Input
                type="number"
                value={targetA}
                onChange={(e) => setTargetA(Number(e.target.value) || 0)}
                max={5}
              />
            </div>
          </div>
        </div>

        {/* Validation Errors or Projection */}
        {simulation.errors.length > 0 ? (
          <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex items-start gap-2 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-1">
              {simulation.errors.map((err, idx) => (
                <p key={idx}>{err}</p>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-1">
              <span className="text-xs text-muted-foreground">Expected Annual Return</span>
              <p className="text-2xl font-bold text-primary">
                {simulation.expectedAnnualReturnNew}%
              </p>
              <p className="text-[11px] text-muted-foreground">
                Baseline previous: {simulation.expectedAnnualReturnOld}%
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
              <span className="text-xs text-muted-foreground">Projected 5Y Corpus</span>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {formatINR(simulation.projectedCorpusNew5Y)}
              </p>
              <p className="text-[11px] text-emerald-600/80">
                Delta: +{formatINR(simulation.projectedDelta5Y)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-muted/50 border space-y-1">
              <span className="text-xs text-muted-foreground">Free Switches Remaining</span>
              <p className="text-2xl font-bold">
                {simulation.allowedSwitchesRemaining} of 4
              </p>
              <p className="text-[11px] text-muted-foreground">
                In current financial year
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
