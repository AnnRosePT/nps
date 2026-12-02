import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { LogOut, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { evaluateNpsExit, ExitScenario } from '@/lib/exitRulesEngine';
import { formatINR } from '@/lib/utils';

export const ExitRulesCalculatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<ExitScenario>('superannuation');
  const [age, setAge] = useState(60);
  const [yearsInNps, setYearsInNps] = useState(15);
  const [totalCorpus, setTotalCorpus] = useState(2500000);

  const result = evaluateNpsExit({
    age,
    yearsInNps,
    totalCorpus,
    scenario,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <LogOut className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS Exit & Annuity Split Planner</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Compare Superannuation (60/40) vs. Premature Exit (20/80) rules under PFRDA guidelines
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Tax-Free Lump Sum
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={scenario === 'superannuation' ? 'default' : 'outline'}
            onClick={() => {
              setScenario('superannuation');
              if (age < 60) setAge(60);
            }}
          >
            Normal Exit (Age 60+)
          </Button>
          <Button
            size="sm"
            variant={scenario === 'premature' ? 'default' : 'outline'}
            onClick={() => {
              setScenario('premature');
              if (age >= 60) setAge(45);
            }}
          >
            Premature Exit (Before 60)
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="exitAge">Subscriber Age (Years)</Label>
            <Input
              id="exitAge"
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value) || 0)}
              min={18}
              max={75}
            />
          </div>
          <div>
            <Label htmlFor="exitTenure">Years in NPS</Label>
            <Input
              id="exitTenure"
              type="number"
              value={yearsInNps}
              onChange={(e) => setYearsInNps(Number(e.target.value) || 0)}
              min={0}
              max={50}
            />
          </div>
          <div>
            <Label htmlFor="exitCorpus">Total Corpus (₹)</Label>
            <Input
              id="exitCorpus"
              type="number"
              value={totalCorpus}
              onChange={(e) => setTotalCorpus(Number(e.target.value) || 0)}
              step={100000}
            />
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            result.isEligible
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
              : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}
        >
          {result.isEligible ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{result.eligibilityReason}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground">
              Tax-Free Lump Sum ({result.lumpSumPercentage}%)
            </span>
            <p className="text-2xl font-bold text-primary">{formatINR(result.lumpSumAmount)}</p>
            <p className="text-[11px] text-muted-foreground">
              {result.fullLumpSumPermitted
                ? `100% withdrawal permitted (Corpus ≤ ${formatINR(result.fullWithdrawalThreshold)})`
                : 'Exempt under Section 10(12A)'}
            </p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">
              Mandatory Annuity Purchase ({result.annuityPercentage}%)
            </span>
            <p className="text-2xl font-bold">{formatINR(result.annuityAmount)}</p>
            <p className="text-[11px] text-muted-foreground">
              Provides lifelong monthly pension via empanelled ASP
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
