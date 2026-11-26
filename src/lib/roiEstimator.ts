/**
 * NPS Return on Investment (ROI) and Compound Annual Growth Rate (CAGR) Engine
 */

export interface RoiInput {
  initialInvestment: number;
  finalPortfolioValue: number;
  durationYears: number;
}

export interface RoiResult {
  totalAbsoluteReturn: number;
  absoluteReturnPercent: number;
  cagrPercent: number;
  gainAmount: number;
}

export function calculateNpsRoi(input: RoiInput): RoiResult {
  const initial = Math.max(1, input.initialInvestment);
  const finalVal = Math.max(0, input.finalPortfolioValue);
  const years = Math.max(0.1, input.durationYears);

  const gainAmount = finalVal - initial;
  const absoluteReturnPercent = Number(((gainAmount / initial) * 100).toFixed(2));

  // CAGR formula: ((Final / Initial) ^ (1 / years) - 1) * 100
  const cagr = Number(((Math.pow(finalVal / initial, 1 / years) - 1) * 100).toFixed(2));

  return {
    totalAbsoluteReturn: gainAmount,
    absoluteReturnPercent,
    cagrPercent: isNaN(cagr) ? 0 : cagr,
    gainAmount,
  };
}
