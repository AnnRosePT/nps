import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, ShieldAlert, Award, Lightbulb, TrendingUp } from 'lucide-react';
import { calculatePensionHealthScore, type HealthScoreInput } from '@/lib/pensionHealthScore';
import { formatINR } from '@/lib/utils';

export function PensionHealthWidget({
  currentAge = 32,
  monthlySalary = 65000,
  monthlyNpsContribution = 6000,
  currentCorpus = 450000,
}: Partial<HealthScoreInput>) {
  const result = useMemo(() => {
    return calculatePensionHealthScore({
      currentAge,
      monthlySalary,
      monthlyNpsContribution,
      currentCorpus,
    });
  }, [currentAge, monthlySalary, monthlyNpsContribution, currentCorpus]);

  const scoreColor =
    result.score >= 80
      ? 'text-success'
      : result.score >= 65
      ? 'text-primary'
      : result.score >= 45
      ? 'text-amber-500'
      : 'text-destructive';

  return (
    <div className="gov-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Activity className="h-5 w-5 text-primary" />
          <h3 className="font-display text-lg font-bold text-foreground">Pension Health & Readiness Score</h3>
        </div>
        <Badge
          className={
            result.rating === 'Excellent'
              ? 'bg-success/15 text-success'
              : result.rating === 'Good'
              ? 'bg-primary/15 text-primary'
              : 'bg-amber-500/15 text-amber-600'
          }
        >
          {result.rating}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
        {/* Score Radial Display */}
        <div className="flex flex-col items-center justify-center rounded-xl bg-secondary/40 p-4 text-center">
          <span className={`text-4xl font-extrabold ${scoreColor}`}>{result.score}</span>
          <span className="text-xs text-muted-foreground mt-0.5">out of 100</span>
        </div>

        {/* Key Metrics */}
        <div className="sm:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg border border-border/60 p-3 bg-card">
            <span className="text-xs text-muted-foreground block">Salary Savings Rate</span>
            <span className="text-base font-bold text-foreground mt-0.5 block">{result.savingsRate}%</span>
            <span className="text-[10px] text-muted-foreground">Target: 10-15%</span>
          </div>

          <div className="rounded-lg border border-border/60 p-3 bg-card">
            <span className="text-xs text-muted-foreground block">Income Replacement</span>
            <span className="text-base font-bold text-primary mt-0.5 block">{result.replacementRatio}%</span>
            <span className="text-[10px] text-muted-foreground">Target: 50%+</span>
          </div>

          <div className="rounded-lg border border-border/60 p-3 bg-card">
            <span className="text-xs text-muted-foreground block">Est. Monthly Pension</span>
            <span className="text-base font-bold text-success mt-0.5 block">{formatINR(result.projectedMonthlyPension)}</span>
            <span className="text-[10px] text-muted-foreground">Lifelong Annuity</span>
          </div>
        </div>
      </div>

      {/* Actionable Tips */}
      <div className="rounded-lg bg-primary/5 border border-primary/15 p-3 text-xs text-foreground space-y-1">
        <div className="font-semibold flex items-center gap-1.5 text-primary">
          <Lightbulb className="h-3.5 w-3.5" />
          Personalized Pension Health Recommendations:
        </div>
        {result.tips.map((tip, i) => (
          <p key={i} className="text-muted-foreground pl-5 relative before:content-['•'] before:absolute before:left-1.5">
            {tip}
          </p>
        ))}
      </div>
    </div>
  );
}
