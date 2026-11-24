import { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Sparkles, Rocket } from 'lucide-react';
import { calculateSipStepUp } from '@/lib/sipStepUpCalculator';
import { formatINR } from '@/lib/utils';

export function StepUpCalculatorWidget() {
  const [initialSip, setInitialSip] = useState(5000);
  const [stepUpPercent, setStepUpPercent] = useState(10);
  const [years, setYears] = useState(20);

  const res = useMemo(() => {
    return calculateSipStepUp({
      initialMonthlySip: initialSip,
      annualStepUpPercent: stepUpPercent,
      investmentYears: years,
      expectedAnnualReturn: 10,
    });
  }, [initialSip, stepUpPercent, years]);

  return (
    <div className="gov-card space-y-5">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
            <Rocket className="h-5 w-5 text-accent" />
            Annual SIP Step-Up Calculator
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Increase your monthly NPS investment by a small percentage each year to build exponential wealth.
          </p>
        </div>
        <Badge className="bg-accent/20 text-accent font-mono text-xs">+{stepUpPercent}% / Year</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="stepup-sip" className="text-xs font-semibold">Initial Monthly SIP (₹)</Label>
          <Input
            id="stepup-sip"
            type="number"
            value={initialSip}
            onChange={(e) => setInitialSip(Number(e.target.value))}
            className="text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between">
            <Label className="text-xs font-semibold">Annual Step-Up</Label>
            <span className="text-xs font-bold text-primary">{stepUpPercent}%</span>
          </div>
          <Slider min={0} max={25} step={1} value={[stepUpPercent]} onValueChange={([v]) => setStepUpPercent(v)} />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between">
            <Label className="text-xs font-semibold">Investment Horizon</Label>
            <span className="text-xs font-bold text-primary">{years} Years</span>
          </div>
          <Slider min={5} max={35} step={1} value={[years]} onValueChange={([v]) => setYears(v)} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="rounded-xl border border-border p-3.5 bg-card text-center">
          <span className="text-xs text-muted-foreground block">Without Step-Up</span>
          <span className="text-xl font-bold text-muted-foreground mt-1 block">{formatINR(res.totalCorpusFlat)}</span>
          <span className="text-[10px] text-muted-foreground">Flat {formatINR(initialSip)}/mo</span>
        </div>

        <div className="rounded-xl border border-primary/40 p-3.5 bg-primary/5 text-center">
          <span className="text-xs text-primary font-semibold block">With {stepUpPercent}% Step-Up</span>
          <span className="text-xl font-bold text-primary mt-1 block">{formatINR(res.totalCorpusStepUp)}</span>
          <span className="text-[10px] text-success font-semibold">{res.multiplier}x wealth multiplier</span>
        </div>

        <div className="rounded-xl border border-success/30 p-3.5 bg-success/10 text-center">
          <span className="text-xs text-success font-semibold block">Extra Wealth Gained</span>
          <span className="text-xl font-bold text-success mt-1 block">+{formatINR(res.extraWealthGenerated)}</span>
          <span className="text-[10px] text-muted-foreground">Due to step-up compounding</span>
        </div>
      </div>
    </div>
  );
}
