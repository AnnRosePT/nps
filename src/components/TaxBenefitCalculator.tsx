import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { IndianRupee, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { calculateTaxSavings } from '@/lib/taxCalculator';
import { formatINR } from '@/lib/utils';

export function TaxBenefitCalculator() {
  const [income, setIncome] = useState(1200000);
  const [basicSalary, setBasicSalary] = useState(600000);
  const [npsContribution, setNpsContribution] = useState(50000);
  const [employerType, setEmployerType] = useState<'0' | '10' | '14'>('10');
  const [other80C, setOther80C] = useState(150000);

  const taxResult = useMemo(() => {
    return calculateTaxSavings({
      annualIncome: income,
      basicSalary,
      npsSelfContribution: npsContribution,
      employerContributionPercent: Number(employerType),
      otherDeductions80C: other80C,
    });
  }, [income, basicSalary, npsContribution, employerType, other80C]);

  return (
    <div className="space-y-6">
      <div className="gov-card space-y-6">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            NPS Tax Benefit & Regime Advisor
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Calculate your tax savings across Section 80CCD(1), Section 80CCD(1B), and Section 80CCD(2) under both Old & New tax regimes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="annual-income" className="text-xs font-semibold">Annual Gross Income</Label>
            <Input
              id="annual-income"
              type="number"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="basic-salary" className="text-xs font-semibold">Annual Basic Salary + DA</Label>
            <Input
              id="basic-salary"
              type="number"
              value={basicSalary}
              onChange={(e) => setBasicSalary(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nps-contribution" className="text-xs font-semibold">Annual NPS Self-Contribution</Label>
            <Input
              id="nps-contribution"
              type="number"
              value={npsContribution}
              onChange={(e) => setNpsContribution(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="employer-type" className="text-xs font-semibold">Employer Contribution [80CCD(2)]</Label>
            <Select value={employerType} onValueChange={(val: '0' | '10' | '14') => setEmployerType(val)}>
              <SelectTrigger id="employer-type" className="text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">None (Self-employed / Individual)</SelectItem>
                <SelectItem value="10">Corporate Sector (10% of Basic)</SelectItem>
                <SelectItem value="14">Government Sector (14% of Basic)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="other-80c" className="text-xs font-semibold">Other 80C Deductions (PPF, ELSS, EPF)</Label>
            <Input
              id="other-80c"
              type="number"
              value={other80C}
              onChange={(e) => setOther80C(Number(e.target.value))}
              className="text-base"
            />
          </div>

          <div className="flex flex-col justify-end">
            <div className="rounded-lg bg-primary/10 border border-primary/20 p-3 text-center">
              <span className="text-xs text-muted-foreground block">Recommended Tax Regime</span>
              <span className="text-lg font-bold text-primary">{taxResult.recommendedRegime}</span>
            </div>
          </div>
        </div>

        {/* Breakdown Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="rounded-xl border border-border p-3 bg-card space-y-1">
            <div className="text-xs text-muted-foreground">Sec 80CCD(1B) Exclusive</div>
            <div className="text-lg font-bold text-success">{formatINR(taxResult.eligible80CCD1B)}</div>
            <p className="text-[11px] text-muted-foreground">Exclusive deduction beyond the ₹1.5L 80C cap</p>
          </div>

          <div className="rounded-xl border border-border p-3 bg-card space-y-1">
            <div className="text-xs text-muted-foreground">Sec 80CCD(2) Employer Benefit</div>
            <div className="text-lg font-bold text-primary">{formatINR(taxResult.eligible80CCD2)}</div>
            <p className="text-[11px] text-muted-foreground">Exempt under BOTH Old and New Regimes</p>
          </div>

          <div className="rounded-xl border border-border p-3 bg-card space-y-1">
            <div className="text-xs text-muted-foreground">Total NPS Tax Savings</div>
            <div className="text-lg font-bold text-accent">{formatINR(taxResult.totalTaxSavingsNPS)}</div>
            <p className="text-[11px] text-muted-foreground">Direct tax saved via NPS investment</p>
          </div>
        </div>

        {/* Side by side comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Card className={`border ${taxResult.recommendedRegime === 'Old Regime' ? 'border-primary ring-1 ring-primary' : 'border-border'}`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="text-base">Old Tax Regime</CardTitle>
                {taxResult.recommendedRegime === 'Old Regime' && (
                  <Badge className="bg-primary text-xs">Lowest Tax</Badge>
                )}
              </div>
              <CardDescription className="text-xs">With all 80C, 80CCD(1B), and 80CCD(2) deductions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm pt-0">
              <div className="flex justify-between text-muted-foreground">
                <span>Taxable Income:</span>
                <span className="font-semibold text-foreground">{formatINR(taxResult.taxableIncomeOld)}</span>
              </div>
              <div className="flex justify-between border-t border-border/50 pt-2 font-bold">
                <span>Net Tax Payable:</span>
                <span className="text-lg text-primary">{formatINR(taxResult.taxPayableOld)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className={`border ${taxResult.recommendedRegime === 'New Regime' ? 'border-primary ring-1 ring-primary' : 'border-border'}`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="text-base">New Tax Regime</CardTitle>
                {taxResult.recommendedRegime === 'New Regime' && (
                  <Badge className="bg-primary text-xs">Lowest Tax</Badge>
                )}
              </div>
              <CardDescription className="text-xs">With standard deduction (₹75k) + 80CCD(2)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm pt-0">
              <div className="flex justify-between text-muted-foreground">
                <span>Taxable Income:</span>
                <span className="font-semibold text-foreground">{formatINR(taxResult.taxableIncomeNew)}</span>
              </div>
              <div className="flex justify-between border-t border-border/50 pt-2 font-bold">
                <span>Net Tax Payable:</span>
                <span className="text-lg text-primary">{formatINR(taxResult.taxPayableNew)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
