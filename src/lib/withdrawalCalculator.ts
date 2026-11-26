/**
 * NPS Partial Withdrawal Eligibility & Limit Engine
 * Implements statutory regulations under PFRDA (Exits and Withdrawals) Regulations.
 */

export type WithdrawalReason =
  | 'higher_education'
  | 'marriage'
  | 'house_purchase'
  | 'medical_critical_illness'
  | 'skill_development';

export interface WithdrawalInput {
  subscriptionTenureYears: number; // Must be at least 3 years
  ownTotalContributions: number;  // Only subscriber's own contributions (excluding employer share & interest)
  priorWithdrawalsCount: number;  // Max 3 times in lifetime
  reason: WithdrawalReason;
}

export interface WithdrawalEligibility {
  isEligible: boolean;
  rejectionReason?: string;
  maxWithdrawableAmount: number; // Capped at 25% of own contributions
  remainingAllowedWithdrawals: number;
  statutoryRuleSummary: string;
}

export function calculatePartialWithdrawal(input: WithdrawalInput): WithdrawalEligibility {
  const { subscriptionTenureYears, ownTotalContributions, priorWithdrawalsCount } = input;

  // Rule 1: Minimum 3 years subscription
  if (subscriptionTenureYears < 3) {
    return {
      isEligible: false,
      rejectionReason: 'Subscribers must complete a minimum of 3 years of subscription to be eligible for partial withdrawal.',
      maxWithdrawableAmount: 0,
      remainingAllowedWithdrawals: Math.max(0, 3 - priorWithdrawalsCount),
      statutoryRuleSummary: 'PFRDA Regulation 8: Minimum 3 years in NPS.',
    };
  }

  // Rule 2: Maximum 3 times in tenure
  if (priorWithdrawalsCount >= 3) {
    return {
      isEligible: false,
      rejectionReason: 'Maximum limit of 3 partial withdrawals reached across the entire NPS lifetime.',
      maxWithdrawableAmount: 0,
      remainingAllowedWithdrawals: 0,
      statutoryRuleSummary: 'PFRDA Regulation 8: Max 3 withdrawals during entire tenure.',
    };
  }

  // Rule 3: Max 25% of own contributions
  const maxAmount = Math.round(Math.max(0, ownTotalContributions) * 0.25);
  const remaining = Math.max(0, 3 - priorWithdrawalsCount);

  return {
    isEligible: true,
    maxWithdrawableAmount: maxAmount,
    remainingAllowedWithdrawals: remaining,
    statutoryRuleSummary: 'Eligible for up to 25% of own cumulative contributions (tax-free under Section 10(12B)).',
  };
}
