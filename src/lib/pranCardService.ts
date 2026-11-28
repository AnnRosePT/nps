import { isValidPranFormat, maskPran } from './pranValidator';

export interface PranCardProfile {
  pran: string;
  maskedPran: string;
  subscriberName: string;
  fatherOrSpouseName: string;
  dateOfBirth: string;
  craName: 'Protean (NSDL)' | 'KFintech' | 'CAMS';
  tier1Active: boolean;
  tier2Active: boolean;
  pfmName: string;
  joiningDate: string;
  qrPayload: string;
}

export function generatePranCardProfile(params: {
  pran: string;
  subscriberName: string;
  fatherOrSpouseName: string;
  dateOfBirth: string;
  craName?: 'Protean (NSDL)' | 'KFintech' | 'CAMS';
  tier2Active?: boolean;
  pfmName?: string;
  joiningDate?: string;
}): PranCardProfile {
  const cleanPran = params.pran.replace(/[\s-]/g, '');
  if (!isValidPranFormat(cleanPran)) {
    throw new Error('Invalid PRAN: Must be a valid 12-digit numeric identifier');
  }

  const maskedPran = maskPran(cleanPran);
  const cra = params.craName || 'Protean (NSDL)';
  const pfm = params.pfmName || 'SBI Pension Funds Pvt Ltd';
  const joinDate = params.joiningDate || new Date().toISOString().split('T')[0];

  const qrPayload = JSON.stringify({
    org: 'PFRDA_NPS_INDIA',
    pran: cleanPran,
    sub: params.subscriberName,
    dob: params.dateOfBirth,
    cra,
    ver: '1.0'
  });

  return {
    pran: cleanPran,
    maskedPran,
    subscriberName: params.subscriberName.trim().toUpperCase(),
    fatherOrSpouseName: params.fatherOrSpouseName.trim().toUpperCase(),
    dateOfBirth: params.dateOfBirth,
    craName: cra,
    tier1Active: true,
    tier2Active: !!params.tier2Active,
    pfmName: pfm,
    joiningDate: joinDate,
    qrPayload,
  };
}
