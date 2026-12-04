import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { DefermentPlannerWidget } from '../components/DefermentPlannerWidget';

describe('DefermentPlannerWidget', () => {
  it('renders NPS deferment planner and age 60-75 corpus breakdown', () => {
    render(<DefermentPlannerWidget />);
    expect(screen.getByText(/NPS Deferment & Continuation Planner/i)).toBeDefined();
    expect(screen.getByText(/Deferred Corpus at Age 65/i)).toBeDefined();
    expect(screen.getByText(/Tax-Free Lump Sum \(60%\)/i)).toBeDefined();
  });
});
