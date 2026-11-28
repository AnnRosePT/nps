export interface AssetAllocation {
  equity: number; // Scheme E (0 - 75%)
  corporateDebt: number; // Scheme C (0 - 100%)
  govtSecurities: number; // Scheme G (0 - 100%)
  alternativeAssets: number; // Scheme A (0 - 5%)
}

export interface SchemeSwitchRequest {
  currentCorpus: number;
  currentAllocation: AssetAllocation;
  targetAllocation: AssetAllocation;
  currentPfm: string;
  targetPfm: string;
  switchesThisFiscalYear: number;
  subscriberAge: number;
}

export interface SchemeSwitchResult {
  isValid: boolean;
  errors: string[];
  isTaxFree: boolean;
  exitLoad: number;
  allowedSwitchesRemaining: number;
  expectedAnnualReturnOld: number;
  expectedAnnualReturnNew: number;
  projectedCorpusOld5Y: number;
  projectedCorpusNew5Y: number;
  projectedDelta5Y: number;
}

export function validateAssetAllocation(allocation: AssetAllocation, age: number): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  const total = allocation.equity + allocation.corporateDebt + allocation.govtSecurities + allocation.alternativeAssets;

  if (Math.abs(total - 100) > 0.01) {
    errors.push(`Asset allocation total must equal 100%. Currently equals ${total}%.`);
  }

  // Age based equity cap: 75% up to age 50, then reduces by 2.5% each year down to 50% at 60
  let maxEquity = 75;
  if (age > 50) {
    const reduction = Math.min(25, (age - 50) * 2.5);
    maxEquity = 75 - reduction;
  }

  if (allocation.equity > maxEquity) {
    errors.push(`Maximum allowed equity allocation at age ${age} is ${maxEquity}%. Specified: ${allocation.equity}%.`);
  }

  if (allocation.alternativeAssets > 5) {
    errors.push(`Maximum allowed alternative assets (Scheme A) is 5%. Specified: ${allocation.alternativeAssets}%.`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function simulateSchemeSwitch(request: SchemeSwitchRequest): SchemeSwitchResult {
  const validation = validateAssetAllocation(request.targetAllocation, request.subscriberAge);
  const errors = [...validation.errors];

  if (request.switchesThisFiscalYear >= 4) {
    errors.push('PFRDA allows a maximum of 4 asset allocation changes per financial year.');
  }

  // Baseline expected returns: E: 12%, C: 8.5%, G: 7.5%, A: 9.0%
  const getExpectedReturn = (alloc: AssetAllocation) => {
    return (
      (alloc.equity * 0.12) +
      (alloc.corporateDebt * 0.085) +
      (alloc.govtSecurities * 0.075) +
      (alloc.alternativeAssets * 0.09)
    ) / 100;
  };

  const oldRate = getExpectedReturn(request.currentAllocation);
  const newRate = getExpectedReturn(request.targetAllocation);

  const corpus = request.currentCorpus;
  const projectedCorpusOld5Y = Math.round(corpus * Math.pow(1 + oldRate, 5));
  const projectedCorpusNew5Y = Math.round(corpus * Math.pow(1 + newRate, 5));
  const projectedDelta5Y = projectedCorpusNew5Y - projectedCorpusOld5Y;

  return {
    isValid: errors.length === 0,
    errors,
    isTaxFree: true, // PFRDA scheme switches are 100% tax exempt
    exitLoad: 0, // Nil exit load
    allowedSwitchesRemaining: Math.max(0, 4 - request.switchesThisFiscalYear - (validation.isValid ? 1 : 0)),
    expectedAnnualReturnOld: Number((oldRate * 100).toFixed(2)),
    expectedAnnualReturnNew: Number((newRate * 100).toFixed(2)),
    projectedCorpusOld5Y,
    projectedCorpusNew5Y,
    projectedDelta5Y,
  };
}
