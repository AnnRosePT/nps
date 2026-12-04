import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { NpsVsPpfWidget } from '../components/NpsVsPpfWidget';

describe('NpsVsPpfWidget', () => {
  it('renders NPS vs PPF vs EPF comparator with projected corpus cards', () => {
    render(<NpsVsPpfWidget />);
    expect(screen.getByText(/NPS vs. PPF vs. EPF\/VPF Wealth Comparator/i)).toBeDefined();
    expect(screen.getAllByText(/NPS \(Tier-I\)/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/EPF \/ VPF/i)).toBeDefined();
  });
});
