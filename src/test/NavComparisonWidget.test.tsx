import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { NavComparisonWidget } from '../components/NavComparisonWidget';

describe('NavComparisonWidget', () => {
  it('renders NAV comparison widget and displays top PFRDA fund managers', () => {
    render(<NavComparisonWidget />);
    expect(screen.getByText(/Historical NAV & Returns Tracker/i)).toBeDefined();
    expect(screen.getByText(/SBI Pension Funds/i)).toBeDefined();
    expect(screen.getAllByText(/HDFC Pension Management/i).length).toBeGreaterThan(0);
  });
});
