import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { AccountTypeComparisonWidget } from '../components/AccountTypeComparisonWidget';

describe('AccountTypeComparisonWidget', () => {
  it('renders Tier-I vs Tier-II comparison card and recommendations', () => {
    render(<AccountTypeComparisonWidget />);
    expect(screen.getByText(/NPS Tier-I vs Tier-II Account Comparison/i)).toBeDefined();
    expect(screen.getByText(/Primary Objective/i)).toBeDefined();
    expect(screen.getAllByText(/Lock-in Period/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Recommendation:/i)).toBeDefined();
  });
});
