export interface PopPointOfPresence {
  id: string;
  name: string;
  type: 'Public Sector Bank' | 'Private Bank' | 'Financial Institution' | 'Online eNPS';
  supportedServices: string[];
  eNpsEnabled: boolean;
  popRegNumber: string;
  tollFree: string;
}

export const PFRDA_POP_DIRECTORY: PopPointOfPresence[] = [
  {
    id: 'sbi-pop',
    name: 'State Bank of India (SBI)',
    type: 'Public Sector Bank',
    supportedServices: ['Tier-I & II Opening', 'Physical Exit Processing', 'CKYC Update', 'Partial Withdrawal'],
    eNpsEnabled: true,
    popRegNumber: 'POP-SBI-001',
    tollFree: '1800-11-2211',
  },
  {
    id: 'hdfc-pop',
    name: 'HDFC Bank Ltd',
    type: 'Private Bank',
    supportedServices: ['Instant eNPS', 'Corporate NPS Onboarding', 'D-Remit Registration', 'Nominee Update'],
    eNpsEnabled: true,
    popRegNumber: 'POP-HDFC-004',
    tollFree: '1800-202-6161',
  },
  {
    id: 'icici-pop',
    name: 'ICICI Bank Ltd',
    type: 'Private Bank',
    supportedServices: ['eNPS Account Opening', 'SIP Setup', 'Fund Switch', 'Grievance Assistance'],
    eNpsEnabled: true,
    popRegNumber: 'POP-ICICI-007',
    tollFree: '1800-1080',
  },
  {
    id: 'kfintech-enps',
    name: 'KFintech eNPS Portal',
    type: 'Online eNPS',
    supportedServices: ['Paperless Aadhaar KYC', 'Instant PRAN', 'D-Remit Virtual ID', 'Zero POP Deposit Fee'],
    eNpsEnabled: true,
    popRegNumber: 'CRA-KFIN-002',
    tollFree: '1800-208-1516',
  },
  {
    id: 'protean-enps',
    name: 'Protean (NSDL) eNPS Portal',
    type: 'Online eNPS',
    supportedServices: ['Online Exit Request', 'Tier-II Activation', 'DigiLocker e-PRAN', 'e-Sign Modification'],
    eNpsEnabled: true,
    popRegNumber: 'CRA-NSDL-001',
    tollFree: '1800-22-2080',
  },
  {
    id: 'post-pop',
    name: 'Department of Posts (India Post)',
    type: 'Financial Institution',
    supportedServices: ['Rural NPS Enrollment', 'APY Onboarding', 'Cash/Cheque Deposit'],
    eNpsEnabled: false,
    popRegNumber: 'POP-POST-019',
    tollFree: '1800-266-6868',
  },
];

export function filterPopProviders(query: string, typeFilter?: string): PopPointOfPresence[] {
  const lower = query.toLowerCase().trim();
  return PFRDA_POP_DIRECTORY.filter((pop) => {
    const matchesType = !typeFilter || typeFilter === 'All' || pop.type === typeFilter;
    const matchesQuery =
      !lower ||
      pop.name.toLowerCase().includes(lower) ||
      pop.popRegNumber.toLowerCase().includes(lower) ||
      pop.supportedServices.some((s) => s.toLowerCase().includes(lower));
    return matchesType && matchesQuery;
  });
}
