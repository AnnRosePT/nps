import { describe, it, expect } from 'vitest';
import { validateNomination, NomineeEntry } from '../lib/nomineeService';

describe('nomineeService', () => {
  it('validates a single 100% adult nominee successfully', () => {
    const nominees: NomineeEntry[] = [
      {
        id: '1',
        fullName: 'Kavita Sharma',
        relationship: 'Spouse',
        dateOfBirth: '1992-05-14',
        isMinor: false,
        sharePercentage: 100,
      },
    ];

    const result = validateNomination(nominees);
    expect(result.isValid).toBe(true);
    expect(result.totalPercentage).toBe(100);
    expect(result.errors.length).toBe(0);
  });

  it('rejects nomination if sum of percentages does not equal 100%', () => {
    const nominees: NomineeEntry[] = [
      {
        id: '1',
        fullName: 'Kavita Sharma',
        relationship: 'Spouse',
        dateOfBirth: '1992-05-14',
        isMinor: false,
        sharePercentage: 60,
      },
      {
        id: '2',
        fullName: 'Aarav Sharma',
        relationship: 'Child',
        dateOfBirth: '2015-08-20',
        isMinor: true,
        guardianName: 'Kavita Sharma',
        sharePercentage: 30, // 60 + 30 = 90% != 100%
      },
    ];

    const result = validateNomination(nominees);
    expect(result.isValid).toBe(false);
    expect(result.errors.some(e => e.includes('must equal 100%'))).toBe(true);
  });

  it('requires guardian details for minor nominees under 18', () => {
    const nominees: NomineeEntry[] = [
      {
        id: '1',
        fullName: 'Aarav Sharma',
        relationship: 'Child',
        dateOfBirth: '2015-08-20',
        isMinor: true,
        sharePercentage: 100,
      },
    ];

    const result = validateNomination(nominees);
    expect(result.isValid).toBe(false);
    expect(result.errors.some(e => e.includes('Guardian name is mandatory'))).toBe(true);
  });
});
