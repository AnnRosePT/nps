import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShieldCheck, AlertCircle, CheckCircle2, IndianRupee, Wallet } from 'lucide-react';
import { calculatePartialWithdrawal, type WithdrawalReason } from '@/lib/withdrawalCalculator';
import { formatINR } from '@/lib/utils';

export function WithdrawalCalculatorWidget() {
  const [tenureYears, setTenureYears] = useState(4);
  const [ownContributions, setOwnContributions] = useState(350000);
  const [priorCount, setPriorCount] = useState(0);
  const [reason, setReason] = useState<WithdrawalReason>('higher_education');

  const result = useMemo(() => {
    return calculatePartialWithdrawal({
      subscriptionTenureYears: tenureYears,
      ownTotalContributions: ownContributions,
      priorWithdrawalsCount: priorCount,
      reason,
    });
  }, [tenureYears, ownContributions, priorCount, reason]);

  return (
    <div className="gov-card space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            NPS Partial Withdrawal Eligibility
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            PFRDA guidelines allow up to 25% of own contributions for emergency milestones.
          </p>
        </div>
        <Badge
          className={
            result.isEligible
              ? 'bg-success/15 text-success'
              : 'bg-destructive/15 text-destructive'
          }
        >
          {result.isEligible ? 'Eligible for Withdrawal' : 'Not Eligible'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <Label className="text-xs font-semibold">Subscription Tenure</Label>
            <span className="text-xs font-bold text-primary">{tenureYears} Years</span>
          </div>
          <Slider min={1} max={30} step={1} value={[tenureYears]} onValueChange={([v]) => setTenureYears(v)} />
          <span className="text-[10px] text-muted-foreground">Min requirement: 3 years</span>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="own-contrib" className="text-xs font-semibold">Own Cumulative Contributions</Label>
          <Input
            id="own-contrib"
            type="number"
            value={ownContributions}
            onChange={(e) => setOwnContributions(Number(e.target.value))}
            className="text-sm"
          />
          <span className="text-[10px] text-muted-foreground">{formatINR(ownContributions)}</span>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="prior-withdrawals" className="text-xs font-semibold">Prior Withdrawals Made</Label>
          <Select value={String(priorCount)} onValueChange={(v) => setPriorCount(Number(v))}>
            <SelectTrigger id="prior-withdrawals" className="text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">0 (First withdrawal)</SelectItem>
              <SelectItem value="1">1 withdrawal completed</SelectItem>
              <SelectItem value="2">2 withdrawals completed</SelectItem>
              <SelectItem value="3">3 withdrawals (Max limit)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reason-select" className="text-xs font-semibold">Eligible Milestone Purpose</Label>
          <Select value={reason} onValueChange={(v: WithdrawalReason) => setReason(v)}>
            <SelectTrigger id="reason-select" className="text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="higher_education">Children Higher Education</SelectItem>
              <SelectItem value="marriage">Marriage of Children</SelectItem>
              <SelectItem value="house_purchase">Purchase / Construction of House</SelectItem>
              <SelectItem value="medical_critical_illness">Critical Illness Treatment</SelectItem>
              <SelectItem value="skill_development">Skill Development Course</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="rounded-xl border border-border p-3.5 bg-card">
          <span className="text-xs text-muted-foreground block">Max Permitted Withdrawal</span>
          <span className="text-2xl font-bold text-success mt-0.5 block">
            {formatINR(result.maxWithdrawableAmount)}
          </span>
          <span className="text-[11px] text-muted-foreground">100% Tax-Free under Sec 10(12B)</span>
        </div>

        <div className="rounded-xl border border-border p-3.5 bg-card">
          <span className="text-xs text-muted-foreground block">Allowed Chances Remaining</span>
          <span className="text-2xl font-bold text-foreground mt-0.5 block">
            {result.remainingAllowedWithdrawals} <span className="text-sm font-normal text-muted-foreground">of 3</span>
          </span>
          <span className="text-[11px] text-muted-foreground">Lifetime NPS quota</span>
        </div>

        <div className="rounded-xl border border-border p-3.5 bg-card flex flex-col justify-center">
          <span className="text-xs font-semibold text-foreground block">Regulation Status</span>
          <p className="text-xs text-muted-foreground mt-0.5">
            {result.isEligible ? result.statutoryRuleSummary : result.rejectionReason}
          </p>
        </div>
      </div>
    </div>
  );
}
