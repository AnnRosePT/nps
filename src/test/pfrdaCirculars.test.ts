import { describe, it, expect } from 'vitest';
import { getCircularsByCategory, searchCirculars, PFRDA_CIRCULARS } from '../lib/pfrdaCirculars';

describe('pfrdaCirculars', () => {
  it('returns all circulars when no category filter is applied', () => {
    const circulars = getCircularsByCategory();
    expect(circulars.length).toBe(PFRDA_CIRCULARS.length);
  });

  it('filters circulars by category', () => {
    const exitCirculars = getCircularsByCategory('Exit & Withdrawal');
    expect(exitCirculars.length).toBeGreaterThan(0);
    expect(exitCirculars.every(c => c.category === 'Exit & Withdrawal')).toBe(true);
  });

  it('searches circulars by keyword across title and circular number', () => {
    const searchResult = searchCirculars('PFRDA/2024');
    expect(searchResult.length).toBeGreaterThan(0);
    expect(searchResult[0].circularNumber).toContain('PFRDA/2024');

    const searchKeyword = searchCirculars('annuity');
    expect(searchKeyword.length).toBeGreaterThan(0);
  });
});
