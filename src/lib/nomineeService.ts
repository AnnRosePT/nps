export type RelationshipType = 'Spouse' | 'Child' | 'Parent' | 'Sibling' | 'Other';

export interface NomineeEntry {
  id: string;
  fullName: string;
  relationship: RelationshipType;
  dateOfBirth: string;
  isMinor: boolean;
  sharePercentage: number;
  guardianName?: string;
  guardianRelationship?: string;
}

export interface NominationValidationResult {
  isValid: boolean;
  totalPercentage: number;
  errors: string[];
}

export function validateNomination(nominees: NomineeEntry[]): NominationValidationResult {
  const errors: string[] = [];

  if (nominees.length === 0) {
    return {
      isValid: false,
      totalPercentage: 0,
      errors: ['At least one nominee is required under PFRDA regulations.'],
    };
  }

  if (nominees.length > 3) {
    errors.push('PFRDA permits a maximum of 3 nominees per PRAN account.');
  }

  let totalShare = 0;

  nominees.forEach((nominee, index) => {
    const num = index + 1;
    if (!nominee.fullName.trim()) {
      errors.push(`Nominee #${num}: Full name is required.`);
    }

    if (nominee.sharePercentage <= 0 || nominee.sharePercentage > 100) {
      errors.push(`Nominee #${num}: Share percentage must be greater than 0% and up to 100%.`);
    }

    if (nominee.isMinor && !nominee.guardianName?.trim()) {
      errors.push(`Nominee #${num} (${nominee.fullName || 'Minor'}): Guardian name is mandatory for minors.`);
    }

    totalShare += nominee.sharePercentage;
  });

  if (Math.abs(totalShare - 100) > 0.01) {
    errors.push(`Total allocation across all nominees must equal 100%. Current total is ${totalShare}%.`);
  }

  return {
    isValid: errors.length === 0,
    totalPercentage: totalShare,
    errors,
  };
}
