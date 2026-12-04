import { describe, it, expect } from 'vitest';
import { filterPopProviders, PFRDA_POP_DIRECTORY } from '../lib/popLocatorService';

describe('popLocatorService', () => {
  it('lists all PFRDA registered POP and eNPS providers', () => {
    expect(PFRDA_POP_DIRECTORY.length).toBeGreaterThanOrEqual(5);
    expect(filterPopProviders('').length).toBe(PFRDA_POP_DIRECTORY.length);
  });

  it('filters POPs by service keyword and institution type', () => {
    const hdfc = filterPopProviders('HDFC');
    expect(hdfc.length).toBe(1);
    expect(hdfc[0].popRegNumber).toBe('POP-HDFC-004');

    const onlineOnly = filterPopProviders('', 'Online eNPS');
    expect(onlineOnly.length).toBe(2);
    expect(onlineOnly.every((p) => p.eNpsEnabled)).toBe(true);
  });
});
