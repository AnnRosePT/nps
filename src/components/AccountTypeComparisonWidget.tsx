import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Layers, CheckCircle2, HelpCircle } from 'lucide-react';
import { getAccountTypeComparison, evaluateAccountSuitability } from '@/lib/accountTypeComparison';

export const AccountTypeComparisonWidget: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState<'retirement_tax' | 'liquidity_growth' | 'both'>('both');
  const comparison = getAccountTypeComparison();
  const suitability = evaluateAccountSuitability(selectedGoal);

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS Tier-I vs Tier-II Account Comparison</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Understand the key distinctions between mandatory retirement and voluntary savings accounts
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-primary border-primary/30">
            PFRDA Dual-Account Structure
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Interactive Suitability Checker */}
        <div className="bg-muted/40 p-4 rounded-xl border space-y-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-primary" />
            <h4 className="font-semibold text-sm">Which account is right for you?</h4>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={selectedGoal === 'retirement_tax' ? 'default' : 'outline'}
              onClick={() => setSelectedGoal('retirement_tax')}
            >
              Tax Savings & Pension
            </Button>
            <Button
              size="sm"
              variant={selectedGoal === 'liquidity_growth' ? 'default' : 'outline'}
              onClick={() => setSelectedGoal('liquidity_growth')}
            >
              Liquidity & Wealth Growth
            </Button>
            <Button
              size="sm"
              variant={selectedGoal === 'both' ? 'default' : 'outline'}
              onClick={() => setSelectedGoal('both')}
            >
              Both / Balanced Strategy
            </Button>
          </div>

          <div className="p-3 bg-card rounded-lg border text-xs space-y-1">
            <span className="font-semibold text-primary">Recommendation: {suitability.recommendedAccount}</span>
            <p className="text-muted-foreground">{suitability.reason}</p>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b bg-muted/20">
                <th className="py-2.5 px-3 font-semibold text-muted-foreground w-1/4">Key Feature</th>
                <th className="py-2.5 px-3 font-semibold text-primary w-3/8">NPS Tier-I (Retirement)</th>
                <th className="py-2.5 px-3 font-semibold text-blue-600 dark:text-blue-400 w-3/8">NPS Tier-II (Savings)</th>
              </tr>
            </thead>
            <tbody>
              {comparison.features.map((feat, idx) => (
                <tr key={idx} className="border-b last:border-b-0 hover:bg-muted/30">
                  <td className="py-2.5 px-3 font-medium text-foreground">{feat.featureName}</td>
                  <td className="py-2.5 px-3 text-muted-foreground">{feat.tier1}</td>
                  <td className="py-2.5 px-3 text-muted-foreground">{feat.tier2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl border bg-primary/5 space-y-2">
            <h5 className="font-semibold text-xs text-primary flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Best Suited for Tier-I:
            </h5>
            <ul className="text-xs space-y-1 text-muted-foreground list-disc pl-4">
              {comparison.tier1SuitableFor.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl border bg-blue-500/5 space-y-2">
            <h5 className="font-semibold text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Best Suited for Tier-II:
            </h5>
            <ul className="text-xs space-y-1 text-muted-foreground list-disc pl-4">
              {comparison.tier2SuitableFor.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
