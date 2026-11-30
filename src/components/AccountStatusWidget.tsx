import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle2, AlertTriangle, ShieldAlert, ArrowRight } from 'lucide-react';
import { evaluateNpsAccountStatus } from '@/lib/reminderService';
import { formatINR } from '@/lib/utils';

export const AccountStatusWidget: React.FC = () => {
  const [contributedAmount, setContributedAmount] = useState(600);
  const [accountType, setAccountType] = useState<'Tier-I' | 'Tier-II'>('Tier-I');

  const status = evaluateNpsAccountStatus({
    contributedSoFar: contributedAmount,
    accountType,
  });

  return (
    <Card className="w-full shadow-md border-border/80">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            <div>
              <CardTitle className="text-xl">Annual Contribution & Status Tracker</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Keep your PRAN active and avoid CRA account freezing for {status.financialYear}
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className={
              status.isCompliant
                ? 'text-emerald-600 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
                : 'text-destructive border-destructive/40 bg-destructive/10'
            }
          >
            {status.isCompliant ? 'Account Status: ACTIVE' : 'Status: AT RISK OF FREEZE'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contributed">Total Deposited in {status.financialYear} (₹)</Label>
            <Input
              id="contributed"
              type="number"
              value={contributedAmount}
              onChange={(e) => setContributedAmount(Number(e.target.value) || 0)}
              step={500}
            />
          </div>

          <div>
            <Label>Account Type</Label>
            <div className="flex gap-2 mt-1">
              {(['Tier-I', 'Tier-II'] as const).map((type) => (
                <Button
                  key={type}
                  size="sm"
                  variant={accountType === type ? 'default' : 'outline'}
                  className="flex-1 text-xs"
                  onClick={() => setAccountType(type)}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border bg-card space-y-1">
            <span className="text-xs text-muted-foreground">Mandatory Min. Deposit</span>
            <p className="text-2xl font-bold">{formatINR(status.minimumRequired)}</p>
            <p className="text-[11px] text-muted-foreground">Per financial year</p>
          </div>

          <div
            className={`p-4 rounded-xl border space-y-1 ${
              status.isCompliant
                ? 'bg-emerald-500/5 border-emerald-500/20'
                : 'bg-destructive/5 border-destructive/20'
            }`}
          >
            <span className="text-xs text-muted-foreground">Shortfall to Compliance</span>
            <p
              className={`text-2xl font-bold ${
                status.isCompliant ? 'text-emerald-600 dark:text-emerald-400' : 'text-destructive'
              }`}
            >
              {formatINR(status.shortfallAmount)}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {status.isCompliant ? 'Fully satisfied for this FY' : 'Deposit before March 31'}
            </p>
          </div>

          <div className="p-4 rounded-xl border bg-primary/5 space-y-1">
            <span className="text-xs text-muted-foreground">Deadline Countdown</span>
            <p className="text-2xl font-bold text-primary">{status.daysRemainingInFY} Days</p>
            <p className="text-[11px] text-muted-foreground">Until March 31 fiscal close</p>
          </div>
        </div>

        {/* Status explanation */}
        {!status.isCompliant ? (
          <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-xs space-y-2 border border-destructive/20">
            <div className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="w-4 h-4" /> Action Required: PRAN will freeze on April 1
            </div>
            <p>
              Under PFRDA rules, if at least {formatINR(status.minimumRequired)} is not deposited within the fiscal year, your account enters <strong>De-activated (Frozen)</strong> status. You will need to deposit ₹500 plus pay a penalty fee of {formatINR(status.penaltyIfFrozen)} to unfreeze it.
            </p>
          </div>
        ) : (
          <div className="p-3 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs flex items-center justify-between border border-emerald-500/20">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Great job! Your NPS account satisfies the annual activity requirement.</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
