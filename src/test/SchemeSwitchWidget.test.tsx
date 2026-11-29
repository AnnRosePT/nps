import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { SchemeSwitchWidget } from '../components/SchemeSwitchWidget';

describe('SchemeSwitchWidget', () => {
  it('renders Scheme Switch simulator and displays expected return and corpus delta', () => {
    render(<SchemeSwitchWidget />);
    expect(screen.getByText(/Scheme Switch & Rebalancing Simulator/i)).toBeDefined();
    expect(screen.getByText(/Target Active Choice Allocation/i)).toBeDefined();
    expect(screen.getByText(/Expected Annual Return/i)).toBeDefined();
    expect(screen.getByText(/Projected 5Y Corpus/i)).toBeDefined();
  });
});
