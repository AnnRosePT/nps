import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { InflationImpactWidget } from '../components/InflationImpactWidget';

describe('InflationImpactWidget', () => {
  it('renders inflation purchasing power estimator with step-up advice', () => {
    render(<InflationImpactWidget />);
    expect(screen.getByText(/Inflation & Real Purchasing Power Estimator/i)).toBeDefined();
    expect(screen.getByText(/Today’s Value at Age 60/i)).toBeDefined();
    expect(screen.getByText(/Target Step-Up Multiplier/i)).toBeDefined();
  });
});
