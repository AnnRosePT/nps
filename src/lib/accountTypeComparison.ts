export interface AccountFeature {
  featureName: string;
  tier1: string;
  tier2: string;
}

export interface AccountComparisonResult {
  features: AccountFeature[];
  tier1SuitableFor: string[];
  tier2SuitableFor: string[];
}

export function getAccountTypeComparison(): AccountComparisonResult {
  return {
    features: [
      {
        featureName: 'Primary Objective',
        tier1: 'Long-term retirement corpus accumulation',
        tier2: 'Voluntary liquid investment and wealth growth',
      },
      {
        featureName: 'Lock-in Period',
        tier1: 'Locked until age 60 (Partial withdrawals under conditions)',
        tier2: 'No lock-in period; full withdrawal permitted anytime',
      },
      {
        featureName: 'Tax Benefits (Contributions)',
        tier1: 'Up to ₹2,00,000 (80CCD(1) + 80CCD(1B))',
        tier2: 'No tax deduction (except Govt employees under 80C)',
      },
      {
        featureName: 'Taxation on Withdrawal',
        tier1: '60% lump-sum tax-free; 40% annuity is taxable as pension',
        tier2: 'Gains taxed at applicable capital gains / slab rates',
      },
      {
        featureName: 'Minimum Opening Deposit',
        tier1: '₹500',
        tier2: '₹1,000',
      },
      {
        featureName: 'Annual Minimum Contribution',
        tier1: '₹1,000 per financial year',
        tier2: 'No mandatory minimum annual contribution',
      },
      {
        featureName: 'Prerequisite',
        tier1: 'Individual Indian Citizen (18-70 years)',
        tier2: 'Must have an active Tier-I account',
      },
    ],
    tier1SuitableFor: [
      'Individuals saving dedicatedly for post-retirement income',
      'Taxpayers looking to save up to ₹50,000 extra under 80CCD(1B)',
      'Disciplined long-term investors aiming for low-cost compounding',
    ],
    tier2SuitableFor: [
      'Investors wanting an ultra-low-cost mutual fund alternative (<0.09% fee)',
      'Emergency or medium-term wealth accumulation with high liquidity',
      'Subscribers seeking hassle-free switching between equity and debt',
    ],
  };
}

export function evaluateAccountSuitability(userGoal: 'retirement_tax' | 'liquidity_growth' | 'both'): {
  recommendedAccount: 'Tier-I' | 'Tier-II' | 'Both Tier-I and Tier-II';
  reason: string;
} {
  switch (userGoal) {
    case 'retirement_tax':
      return {
        recommendedAccount: 'Tier-I',
        reason: 'Tier-I provides exclusive tax deductions under Section 80CCD(1B) and disciplined compounding for retirement.',
      };
    case 'liquidity_growth':
      return {
        recommendedAccount: 'Tier-II',
        reason: 'Tier-II offers instant liquidity with no exit load and low fund management fees, suitable for short-to-medium horizons.',
      };
    case 'both':
    default:
      return {
        recommendedAccount: 'Both Tier-I and Tier-II',
        reason: 'Maximize tax benefits through Tier-I while parking surplus funds in Tier-II for market returns and complete withdrawal flexibility.',
      };
  }
}
