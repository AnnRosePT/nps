import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, BarChart3, ShieldCheck, Award } from 'lucide-react';
import { AssetClass, getSchemesByAssetClass, getTopPerformingScheme } from '@/lib/navTrackerService';
import { formatINR } from '@/lib/utils';

export const NavComparisonWidget: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState<AssetClass>('E');
  const [selectedPeriod, setSelectedPeriod] = useState<'1Y' | '3Y' | '5Y' | 'Inception'>('5Y');

  const schemes = getSchemesByAssetClass(selectedAsset);
  const topScheme = getTopPerformingScheme(selectedAsset, selectedPeriod);

  const assetLabels: Record<AssetClass, { name: string; desc: string }> = {
    E: { name: 'Scheme E (Equity)', desc: 'High growth index & large-cap equities (up to 75%)' },
    C: { name: 'Scheme C (Corporate Debt)', desc: 'High-rated corporate bonds and infrastructure debt' },
    G: { name: 'Scheme G (Govt Securities)', desc: 'Central & State Government Bonds (Sovereign risk)' },
    A: { name: 'Scheme A (Alternative Assets)', desc: 'REITs, InvITs, and AIFs (capped at 5%)' },
  };

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Historical NAV & Returns Tracker</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                PFRDA regulated Pension Fund Manager comparative analysis
              </p>
            </div>
          </div>
          <Badge variant="outline" className="w-fit text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Max Expense Cap 0.09%
          </Badge>
        </div>

        {/* Asset Class Selector */}
        <div className="flex flex-wrap gap-2 mt-4">
          {(['E', 'C', 'G', 'A'] as AssetClass[]).map((cls) => (
            <Button
              key={cls}
              size="sm"
              variant={selectedAsset === cls ? 'default' : 'outline'}
              onClick={() => setSelectedAsset(cls)}
            >
              {cls === 'E' ? 'Equity (E)' : cls === 'C' ? 'Corp Debt (C)' : cls === 'G' ? 'Govt Sec (G)' : 'Alternative (A)'}
            </Button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground italic mt-1">
          {assetLabels[selectedAsset].desc}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Period Selector */}
        <div className="flex items-center justify-between border-b pb-3">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Returns Window
          </span>
          <div className="flex gap-1">
            {(['1Y', '3Y', '5Y', 'Inception'] as const).map((period) => (
              <Button
                key={period}
                size="sm"
                variant={selectedPeriod === period ? 'secondary' : 'ghost'}
                className="text-xs h-7 px-2.5 font-medium"
                onClick={() => setSelectedPeriod(period)}
              >
                {period}
              </Button>
            ))}
          </div>
        </div>

        {/* Schemes Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="py-2.5 pr-4">Pension Fund Manager</th>
                <th className="py-2.5 px-3 text-right">Latest NAV (₹)</th>
                <th className="py-2.5 px-3 text-right">{selectedPeriod} CAGR</th>
                <th className="py-2.5 px-3 text-right">Expense Ratio</th>
                <th className="py-2.5 pl-3 text-right">AUM (₹ Cr)</th>
              </tr>
            </thead>
            <tbody>
              {schemes.map((scheme) => {
                const isTop = topScheme?.id === scheme.id;
                const cagr =
                  selectedPeriod === '1Y'
                    ? scheme.cagr1Y
                    : selectedPeriod === '3Y'
                    ? scheme.cagr3Y
                    : selectedPeriod === '5Y'
                    ? scheme.cagr5Y
                    : scheme.cagrInception;

                return (
                  <tr
                    key={scheme.id}
                    className={`border-b last:border-b-0 hover:bg-muted/40 transition-colors ${
                      isTop ? 'bg-amber-50/50 dark:bg-amber-950/10' : ''
                    }`}
                  >
                    <td className="py-3 pr-4 font-medium flex items-center gap-1.5">
                      {isTop && <Award className="w-4 h-4 text-amber-500 shrink-0" />}
                      <span>{scheme.pfmName}</span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-medium">
                      ₹{scheme.currentNav.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                      +{cagr.toFixed(1)}%
                    </td>
                    <td className="py-3 px-3 text-right text-muted-foreground">
                      {scheme.expenseRatio.toFixed(2)}%
                    </td>
                    <td className="py-3 pl-3 text-right font-mono text-muted-foreground">
                      ₹{scheme.aumCrores.toLocaleString('en-IN')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {topScheme && (
          <div className="bg-primary/5 rounded-lg p-3 text-xs flex items-center justify-between">
            <span className="text-muted-foreground">
              Top Pick in {selectedAsset} for {selectedPeriod}:
            </span>
            <span className="font-semibold text-primary">
              {topScheme.pfmName}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
