import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Hourglass, CheckCircle2, AlertTriangle } from 'lucide-react';
import { simulateNpsDeferment, DefermentMode } from '@/lib/defermentSimulator';
import { formatINR } from '@/lib/utils';

export const DefermentPlannerWidget: React.FC = () => {
  const [corpusAt60, setCorpusAt60] = useState(5000000);
  const [deferYears, setDeferYears] = useState(5);
  const [annualReturn, setAnnualReturn] = useState(8.5);
  const [annualContrib, setAnnualContrib] = useState(100000);
  const [mode, setMode] = useState<DefermentMode>('both_continuation');

  const result = simulateNpsDeferment({
    corpusAt60,
    deferYears,
    expectedAnnualReturn: annualReturn,
    annualContributionDuringDeferment: annualContrib,
    mode,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Hourglass className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS Deferment & Continuation Planner (Age 60–75)</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Delay exit or annuity purchase beyond age 60 to compound wealth up to age 75
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-primary border-primary/30 text-xs">
            Exit Age: {result.finalAge} Yrs
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={mode === 'both_continuation' ? 'default' : 'outline'}
            onClick={() => setMode('both_continuation')}
          >
            Continue + Contribute (Up to 75)
          </Button>
          <Button
            size="sm"
            variant={mode === 'lump_sum_only' ? 'default' : 'outline'}
            onClick={() => setMode('lump_sum_only')}
          >
            Defer Lump Sum (Up to 75)
          </Button>
          <Button
            size="sm"
            variant={mode === 'annuity_only' ? 'default' : 'outline'}
            onClick={() => setMode('annuity_only')}
          >
            Defer Annuity (Max 3 Yrs)
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="defCorpus">Corpus at Age 60 (₹)</Label>
            <Input
              id="defCorpus"
              type="number"
              value={corpusAt60}
              onChange={(e) => setCorpusAt60(Number(e.target.value) || 0)}
              step={100000}
            />
          </div>
          <div>
            <Label htmlFor="defYears">Deferment Years (0–15)</Label>
            <Input
              id="defYears"
              type="number"
              value={deferYears}
              onChange={(e) => setDeferYears(Math.min(15, Math.max(0, Number(e.target.value) || 0)))}
              min={0}
              max={15}
            />
          </div>
          <div>
            <Label htmlFor="defReturn">Expected Yield (% p.a.)</Label>
            <Input
              id="defReturn"
              type="number"
              value={annualReturn}
              onChange={(e) => setAnnualReturn(Number(e.target.value) || 0)}
              step={0.5}
            />
          </div>
          <div>
            <Label htmlFor="defContrib">Annual Top-up (₹)</Label>
            <Input
              id="defContrib"
              type="number"
              value={annualContrib}
              disabled={mode !== 'both_continuation'}
              onChange={(e) => setAnnualContrib(Number(e.target.value) || 0)}
              step={10000}
            />
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            result.isValidAgeLimit
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
              : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}
        >
          {result.isValidAgeLimit ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{result.ruleSummary}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground">Deferred Corpus at Age {result.finalAge}</span>
            <p className="text-2xl font-bold text-primary">{formatINR(result.deferredCorpus)}</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
              +{formatINR(result.corpusGrowthDelta)} growth
            </p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Tax-Free Lump Sum (60%)</span>
            <p className="text-2xl font-bold">{formatINR(result.lumpSum60Percent)}</p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Annuity Allocation (40%)</span>
            <p className="text-2xl font-bold">{formatINR(result.annuity40Percent)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
