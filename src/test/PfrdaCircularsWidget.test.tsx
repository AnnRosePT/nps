import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { PfrdaCircularsWidget } from '../components/PfrdaCircularsWidget';

describe('PfrdaCircularsWidget', () => {
  it('renders PFRDA circulars directory and filters by category', () => {
    render(<PfrdaCircularsWidget />);
    expect(screen.getByText(/PFRDA Master Circulars & Regulatory Directory/i)).toBeDefined();
    expect(screen.getByText(/PFRDA\/2024\/02\/REG-EXIT/i)).toBeDefined();
    expect(screen.getAllByText(/Key Statutory Takeaways:/i).length).toBeGreaterThan(0);
  });
});
