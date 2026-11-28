import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { PranCardWidget } from '../components/PranCardWidget';

describe('PranCardWidget', () => {
  it('renders the e-PRAN card preview with default values', () => {
    render(<PranCardWidget />);
    expect(screen.getByText(/e-PRAN Card Generator/i)).toBeDefined();
    expect(screen.getByText(/NATIONAL PENSION SYSTEM/i)).toBeDefined();
    expect(screen.getByText(/ANANYA DESHMUKH/i)).toBeDefined();
    expect(screen.getByText(/Tier-I Active/i)).toBeDefined();
  });
});
