import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { NomineeManagerWidget } from '../components/NomineeManagerWidget';

describe('NomineeManagerWidget', () => {
  it('renders nomination manager widget and displays 100% compliance badge', () => {
    render(<NomineeManagerWidget />);
    expect(screen.getByText(/NPS Nominee & Succession Allocation/i)).toBeDefined();
    expect(screen.getByText(/Total Share: 100% \/ 100%/i)).toBeDefined();
    expect(screen.getByDisplayValue(/KAVITA SHARMA/i)).toBeDefined();
    expect(screen.getByText(/Ready to submit/i)).toBeDefined();
  });
});
