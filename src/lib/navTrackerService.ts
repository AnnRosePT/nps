export type AssetClass = 'E' | 'C' | 'G' | 'A';

export interface SchemeNavRecord {
  id: string;
  pfmName: string;
  schemeName: string;
  assetClass: AssetClass;
  currentNav: number;
  navDate: string;
  cagr1Y: number;
  cagr3Y: number;
  cagr5Y: number;
  cagrInception: number;
  expenseRatio: number;
  aumCrores: number;
}

export const PFM_NAV_RECORDS: SchemeNavRecord[] = [
  {
    id: 'sbi-e',
    pfmName: 'SBI Pension Funds',
    schemeName: 'SBI Pension Fund Scheme E (Tier-I)',
    assetClass: 'E',
    currentNav: 64.82,
    navDate: '2026-11-20',
    cagr1Y: 17.8,
    cagr3Y: 15.4,
    cagr5Y: 14.6,
    cagrInception: 13.9,
    expenseRatio: 0.05,
    aumCrores: 45200,
  },
  {
    id: 'hdfc-e',
    pfmName: 'HDFC Pension Management',
    schemeName: 'HDFC Pension Fund Scheme E (Tier-I)',
    assetClass: 'E',
    currentNav: 71.45,
    navDate: '2026-11-20',
    cagr1Y: 18.5,
    cagr3Y: 16.1,
    cagr5Y: 15.2,
    cagrInception: 14.8,
    expenseRatio: 0.06,
    aumCrores: 39100,
  },
  {
    id: 'icici-e',
    pfmName: 'ICICI Prudential Pension',
    schemeName: 'ICICI Pru Pension Fund Scheme E (Tier-I)',
    assetClass: 'E',
    currentNav: 68.30,
    navDate: '2026-11-20',
    cagr1Y: 18.1,
    cagr3Y: 15.8,
    cagr5Y: 14.9,
    cagrInception: 14.2,
    expenseRatio: 0.05,
    aumCrores: 32400,
  },
  {
    id: 'lic-c',
    pfmName: 'LIC Pension Fund',
    schemeName: 'LIC Pension Fund Scheme C (Tier-I)',
    assetClass: 'C',
    currentNav: 41.20,
    navDate: '2026-11-20',
    cagr1Y: 8.9,
    cagr3Y: 8.4,
    cagr5Y: 8.7,
    cagrInception: 9.3,
    expenseRatio: 0.04,
    aumCrores: 28900,
  },
  {
    id: 'sbi-c',
    pfmName: 'SBI Pension Funds',
    schemeName: 'SBI Pension Fund Scheme C (Tier-I)',
    assetClass: 'C',
    currentNav: 42.15,
    navDate: '2026-11-20',
    cagr1Y: 8.7,
    cagr3Y: 8.5,
    cagr5Y: 8.9,
    cagrInception: 9.5,
    expenseRatio: 0.05,
    aumCrores: 31200,
  },
  {
    id: 'uti-g',
    pfmName: 'UTI Retirement Solutions',
    schemeName: 'UTI Pension Fund Scheme G (Tier-I)',
    assetClass: 'G',
    currentNav: 38.90,
    navDate: '2026-11-20',
    cagr1Y: 9.2,
    cagr3Y: 7.9,
    cagr5Y: 8.3,
    cagrInception: 9.1,
    expenseRatio: 0.04,
    aumCrores: 24500,
  },
  {
    id: 'sbi-g',
    pfmName: 'SBI Pension Funds',
    schemeName: 'SBI Pension Fund Scheme G (Tier-I)',
    assetClass: 'G',
    currentNav: 39.40,
    navDate: '2026-11-20',
    cagr1Y: 9.1,
    cagr3Y: 8.1,
    cagr5Y: 8.5,
    cagrInception: 9.2,
    expenseRatio: 0.05,
    aumCrores: 35600,
  },
  {
    id: 'kotak-a',
    pfmName: 'Kotak Pension Fund',
    schemeName: 'Kotak Pension Fund Scheme A (Tier-I)',
    assetClass: 'A',
    currentNav: 15.20,
    navDate: '2026-11-20',
    cagr1Y: 10.4,
    cagr3Y: 9.8,
    cagr5Y: 9.5,
    cagrInception: 9.2,
    expenseRatio: 0.07,
    aumCrores: 4200,
  }
];

export function getSchemesByAssetClass(assetClass: AssetClass): SchemeNavRecord[] {
  return PFM_NAV_RECORDS.filter(r => r.assetClass === assetClass);
}

export function getTopPerformingScheme(assetClass: AssetClass, period: '1Y' | '3Y' | '5Y' | 'Inception' = '5Y'): SchemeNavRecord | null {
  const schemes = getSchemesByAssetClass(assetClass);
  if (schemes.length === 0) return null;

  return schemes.reduce((prev, curr) => {
    const prevVal = period === '1Y' ? prev.cagr1Y : period === '3Y' ? prev.cagr3Y : period === '5Y' ? prev.cagr5Y : prev.cagrInception;
    const currVal = period === '1Y' ? curr.cagr1Y : period === '3Y' ? curr.cagr3Y : period === '5Y' ? curr.cagr5Y : curr.cagrInception;
    return currVal > prevVal ? curr : prev;
  });
}
