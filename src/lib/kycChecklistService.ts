export interface KycChecklistItem {
  id: string;
  title: string;
  description: string;
  mandatory: boolean;
  completed: boolean;
}

export interface KycComplianceSummary {
  totalItems: number;
  completedItems: number;
  completionPercentage: number;
  mandatoryPendingCount: number;
  isFullyCompliant: boolean;
}

export const DEFAULT_KYC_CHECKLIST: KycChecklistItem[] = [
  {
    id: 'pan-aadhaar-link',
    title: 'PAN & Aadhaar Seeding',
    description: 'Link valid PAN and Aadhaar with CRA to prevent PRAN freeze and enable e-Sign.',
    mandatory: true,
    completed: true,
  },
  {
    id: 'ckyc-verification',
    title: 'Central KYC (CKYC) Registry Verification',
    description: 'Ensure 14-digit CKYC identifier is verified by your POP or e-NPS portal.',
    mandatory: true,
    completed: true,
  },
  {
    id: 'nominee-registry',
    title: 'Nominee Registration (100% Allocated)',
    description: 'Designate up to 3 nominees with verified relationship and share percentages.',
    mandatory: true,
    completed: false,
  },
  {
    id: 'penny-drop-bank',
    title: 'Bank Account Penny-Drop Verification',
    description: 'Validate active savings bank IFSC and account number for smooth withdrawal payout.',
    mandatory: true,
    completed: true,
  },
  {
    id: 'fatca-declaration',
    title: 'FATCA / CRS Self-Certification',
    description: 'Submit mandatory tax residency self-certification required by PFRDA.',
    mandatory: true,
    completed: false,
  },
  {
    id: 'epran-download',
    title: 'Digital e-PRAN Card Saved in DigiLocker',
    description: 'Fetch and store your digitally signed PRAN card via DigiLocker for instant KYC.',
    mandatory: false,
    completed: false,
  },
];

export function evaluateKycCompliance(items: KycChecklistItem[]): KycComplianceSummary {
  const totalItems = items.length;
  const completedItems = items.filter((item) => item.completed).length;
  const mandatoryPendingCount = items.filter((item) => item.mandatory && !item.completed).length;
  const completionPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return {
    totalItems,
    completedItems,
    completionPercentage,
    mandatoryPendingCount,
    isFullyCompliant: mandatoryPendingCount === 0,
  };
}
