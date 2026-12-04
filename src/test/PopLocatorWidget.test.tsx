import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { PopLocatorWidget } from '../components/PopLocatorWidget';

describe('PopLocatorWidget', () => {
  it('renders PFRDA POP & eNPS directory with authorized banks and portals', () => {
    render(<PopLocatorWidget />);
    expect(screen.getByText(/PFRDA Point of Presence \(POP\) & eNPS Directory/i)).toBeDefined();
    expect(screen.getByText(/State Bank of India \(SBI\)/i)).toBeDefined();
    expect(screen.getByText(/Protean \(NSDL\) eNPS Portal/i)).toBeDefined();
  });
});
