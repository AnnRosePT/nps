import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { AnnuityQuoteWidget } from '@/components/AnnuityQuoteWidget';
import { DefermentPlannerWidget } from '@/components/DefermentPlannerWidget';
import { PopLocatorWidget } from '@/components/PopLocatorWidget';
import { PfrdaCircularsWidget } from '@/components/PfrdaCircularsWidget';
import { ShieldCheck, Info, FileCheck, CheckCircle2, Landmark } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function AnnuityPage() {
  const { t } = useTranslation();

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Annuity Service Providers & Quotations</h1>
        <p className="mt-1 text-muted-foreground senior-text-boost">
          Compare lifetime monthly pension quotes across PFRDA-empanelled life insurers and choose the right annuity scheme.
        </p>
      </div>

      {/* Regulatory Guidelines Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
          <Landmark className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm text-foreground">PFRDA 40% Mandatory Annuity Rule</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              At age 60, a minimum of 40% of the accumulated NPS corpus must be utilized to buy an annuity for lifelong monthly pension. Up to 60% can be withdrawn tax-free as a lump sum.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm text-foreground">Direct Insurer Payment</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Pension payments are directly disbursed to your bank account on the 1st of every month by your chosen Annuity Service Provider (ASP).
            </p>
          </div>
        </div>
      </div>

      {/* Main Quotation Engine Widget */}
      <AnnuityQuoteWidget />

      {/* Deferment, POP Locator & Regulatory Circulars */}
      <DefermentPlannerWidget />
      <PopLocatorWidget />
      <PfrdaCircularsWidget />
    </div>
  );
}
