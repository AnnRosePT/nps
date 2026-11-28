import { describe, it, expect } from 'vitest';
import { generatePranCardProfile } from '../lib/pranCardService';

describe('pranCardService', () => {
  it('successfully generates a formatted e-PRAN profile for valid 12-digit PRAN', () => {
    const profile = generatePranCardProfile({
      pran: '1100 1234 5678',
      subscriberName: 'Rajesh Kumar Sharma',
      fatherOrSpouseName: 'Mohan Lal Sharma',
      dateOfBirth: '1988-06-15',
      tier2Active: true,
    });

    expect(profile.pran).toBe('110012345678');
    expect(profile.maskedPran).toBe('XXXX-XXXX-5678');
    expect(profile.subscriberName).toBe('RAJESH KUMAR SHARMA');
    expect(profile.fatherOrSpouseName).toBe('MOHAN LAL SHARMA');
    expect(profile.tier1Active).toBe(true);
    expect(profile.tier2Active).toBe(true);
    expect(profile.craName).toBe('Protean (NSDL)');
    expect(profile.qrPayload).toContain('PFRDA_NPS_INDIA');
  });

  it('throws an error if the PRAN format is invalid', () => {
    expect(() => {
      generatePranCardProfile({
        pran: '12345',
        subscriberName: 'Test',
        fatherOrSpouseName: 'Father',
        dateOfBirth: '1990-01-01',
      });
    }).toThrow(/Invalid PRAN/);
  });
});
