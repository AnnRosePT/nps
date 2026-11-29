import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Building2, Sparkles, ShieldCheck } from 'lucide-react';
import { calculateCorporateNps, SectorType } from '@/lib/corporateNpsService';
import { formatINR } from '@/lib/utils';

export const CorporateNpsWidget: React.FC = () => {
  const [basicSalary, setBasicSalary] = useState(80000);
  const [sector, setSector] = useState<SectorType>('private');
  const [taxSlab, setTaxSlab] = useState(30);

  const benefit = calculateCorporateNps({
    basicMonthlySalary: basicSalary,
    sector,
    taxSlabPercentage: taxSlab,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Corporate NPS Tax Optimizer (Section 80CCD(2))</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Save additional tax via employer NPS contributions without affecting 80C or 80CCD(1B) limits
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs">
            <Sparkles className="w-3.5 h-3.5 mr-1" /> Valid in Old & New Regime
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="basic">Monthly Basic Salary (₹)</Label>
            <Input
              id="basic"
              type="number"
              value={basicSalary}
              onChange={(e) => setBasicSalary(Number(e.target.value) || 0)}
              step={5000}
            />
          </div>

          <div>
            <Label>Employment Sector</Label>
            <div className="flex gap-2 mt-1">
              <Button
                size="sm"
                variant={sector === 'private' ? 'default' : 'outline'}
                className="flex-1 text-xs"
                onClick={() => setSector('private')}
              >
                Private (Max 10%)
              </Button>
              <Button
                size="sm"
                variant={sector === 'government' ? 'default' : 'outline'}
                className="flex-1 text-xs"
                onClick={() => setSector('government')}
              >
                Govt (Max 14%)
              </Button>
            </div>
          </div>

          <div>
            <Label>Your Income Tax Slab</Label>
            <div className="flex gap-2 mt-1">
              {[20, 30].map((slab) => (
                <Button
                  key={slab}
                  size="sm"
                  variant={taxSlab === slab ? 'secondary' : 'ghost'}
                  className="flex-1 text-xs border"
                  onClick={() => setTaxSlab(slab)}
                >
                  {slab}% Slab
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Results summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground">Employer Annual NPS Deposit</span>
            <p className="text-2xl font-bold text-primary">
              {formatINR(benefit.annualContribution)}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {formatINR(benefit.monthlyContribution)} / month ({benefit.eligibleCapPercentage}% of Basic)
            </p>
          </div>

          <div className="p-4 rounded-xl border bg-emerald-500/5 space-y-1">
            <span className="text-xs text-muted-foreground">Annual Tax Saved Directly</span>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatINR(benefit.annualTaxSaved)}
            </p>
            <p className="text-[11px] text-emerald-600/80">
              Zero income tax payable on this portion
            </p>
          </div>

          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Net Cost to Your Pocket</span>
            <p className="text-2xl font-bold">
              {formatINR(benefit.effectiveCostToEmployee)}
            </p>
            <p className="text-[11px] text-muted-foreground">
              The rest is subsidized by tax savings
            </p>
          </div>
        </div>

        {/* Informational callout */}
        <div className="p-3 bg-muted/40 rounded-xl border text-xs flex items-start gap-2 text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p>
            <strong>CTC Restructuring Tip:</strong> Ask your employer’s HR or payroll team to route up to {benefit.eligibleCapPercentage}% of your Basic Salary into Corporate NPS under Section 80CCD(2). It immediately reduces your net taxable salary across both Old and New Tax Regimes.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
