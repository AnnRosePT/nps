import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ClipboardCheck, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import {
  DEFAULT_KYC_CHECKLIST,
  evaluateKycCompliance,
  KycChecklistItem,
} from '@/lib/kycChecklistService';

export const KycComplianceChecklistWidget: React.FC = () => {
  const [items, setItems] = useState<KycChecklistItem[]>(DEFAULT_KYC_CHECKLIST);
  const summary = evaluateKycCompliance(items);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">NPS KYC & Compliance Checklist</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Ensure uninterrupted contributions, seamless withdrawals, and statutory compliance
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className={
              summary.isFullyCompliant
                ? 'text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-xs'
                : 'text-amber-600 border-amber-400 bg-amber-50 dark:bg-amber-950/20 text-xs'
            }
          >
            {summary.completionPercentage}% Completed ({summary.completedItems}/{summary.totalItems})
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${summary.completionPercentage}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                item.completed
                  ? 'bg-emerald-500/5 border-emerald-500/20'
                  : 'bg-card hover:bg-muted/40 border-border'
              }`}
            >
              {item.completed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
              )}
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-sm font-medium ${
                      item.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                    }`}
                  >
                    {item.title}
                  </span>
                  {item.mandatory && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                      Mandatory
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            </button>
          ))}
        </div>

        {!summary.isFullyCompliant && (
          <div className="p-3 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-xl border border-amber-500/20 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              {summary.mandatoryPendingCount} mandatory compliance item(s) pending. Complete these in your CRA portal or DigiLocker.
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
