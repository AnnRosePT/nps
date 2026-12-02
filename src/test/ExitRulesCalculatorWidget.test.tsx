import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { ExitRulesCalculatorWidget } from '../components/ExitRulesCalculatorWidget';

describe('ExitRulesCalculatorWidget', () => {
  it('renders NPS Exit & Annuity Split Planner with default 60/40 split', () => {
    render(<ExitRulesCalculatorWidget />);
    expect(screen.getByText(/NPS Exit & Annuity Split Planner/i)).toBeDefined();
    expect(screen.getByText(/Tax-Free Lump Sum \(60%\)/i)).toBeDefined();
    expect(screen.getByText(/Mandatory Annuity Purchase \(40%\)/i)).toBeDefined();
  });
});
