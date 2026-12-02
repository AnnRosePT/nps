import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { KycComplianceChecklistWidget } from '../components/KycComplianceChecklistWidget';

describe('KycComplianceChecklistWidget', () => {
  it('renders KYC checklist with progress and pending mandatory warning', () => {
    render(<KycComplianceChecklistWidget />);
    expect(screen.getByText(/NPS KYC & Compliance Checklist/i)).toBeDefined();
    expect(screen.getByText(/50% Completed \(3\/6\)/i)).toBeDefined();
    expect(screen.getByText(/PAN & Aadhaar Seeding/i)).toBeDefined();
    expect(screen.getByText(/2 mandatory compliance item\(s\) pending/i)).toBeDefined();
  });
});
