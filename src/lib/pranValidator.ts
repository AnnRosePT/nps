/**
 * PRAN (Permanent Retirement Account Number) Utility & Luhn/Format Validator
 */

export function formatPran(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  if (digits.length <= 4) return digits;
  if (digits.length <= 8) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
}

export function isValidPranFormat(pran: string): boolean {
  const clean = pran.replace(/[\s-]/g, '');
  return /^\d{12}$/.test(clean);
}

export function maskPran(pran: string): string {
  const clean = pran.replace(/[\s-]/g, '');
  if (clean.length !== 12) return pran;
  return `XXXX-XXXX-${clean.slice(8)}`;
}
