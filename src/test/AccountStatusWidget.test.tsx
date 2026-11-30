import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { AccountStatusWidget } from '../components/AccountStatusWidget';

describe('AccountStatusWidget', () => {
  it('renders account status widget and deadline countdown', () => {
    render(<AccountStatusWidget />);
    expect(screen.getByText(/Annual Contribution & Status Tracker/i)).toBeDefined();
    expect(screen.getByText(/Mandatory Min. Deposit/i)).toBeDefined();
    expect(screen.getByText(/Shortfall to Compliance/i)).toBeDefined();
    expect(screen.getByText(/Deadline Countdown/i)).toBeDefined();
  });
});
