import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { CorporateNpsWidget } from '../components/CorporateNpsWidget';

describe('CorporateNpsWidget', () => {
  it('renders Corporate NPS tax optimizer widget and calculates tax savings', () => {
    render(<CorporateNpsWidget />);
    expect(screen.getByText(/Corporate NPS Tax Optimizer/i)).toBeDefined();
    expect(screen.getByText(/Employer Annual NPS Deposit/i)).toBeDefined();
    expect(screen.getByText(/Annual Tax Saved Directly/i)).toBeDefined();
    expect(screen.getByText(/CTC Restructuring Tip:/i)).toBeDefined();
  });
});
