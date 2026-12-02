import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { SlwPlannerWidget } from '../components/SlwPlannerWidget';

describe('SlwPlannerWidget', () => {
  it('renders SLW planner widget and displays payout and phased cashflow', () => {
    render(<SlwPlannerWidget />);
    expect(screen.getByText(/Systematic Lump Sum Withdrawal \(SLW\) Planner/i)).toBeDefined();
    expect(screen.getByText(/Total Phased Cashflow/i)).toBeDefined();
    expect(screen.getByText(/Extra Post-Retirement Yield/i)).toBeDefined();
  });
});
