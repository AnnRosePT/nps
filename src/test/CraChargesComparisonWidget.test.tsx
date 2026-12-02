import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { CraChargesComparisonWidget } from '../components/CraChargesComparisonWidget';

describe('CraChargesComparisonWidget', () => {
  it('renders CRA fee calculator and shows breakdown metrics', () => {
    render(<CraChargesComparisonWidget />);
    expect(screen.getByText(/NPS CRA & Transaction Fee Calculator/i)).toBeDefined();
    expect(screen.getByText(/CRA Annual AMC/i)).toBeDefined();
    expect(screen.getByText(/Total Annual Fee/i)).toBeDefined();
  });
});
