import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VitalStatsCard } from './VitalStatsCard';

const sampleRows = [
  { label: 'Location', value: 'Joinville, SC, Brazil' },
  { label: 'Experience', value: '3+ years' },
  { label: 'English', value: 'B2 Upper-Intermediate' },
  { label: 'Stack', value: 'NestJS · Node.js · TypeScript' },
];

describe('VitalStatsCard', () => {
  it('should render the name and role headers', () => {
    render(
      <VitalStatsCard name="Danillo Boing" subtitle="Software Engineer @ Billor" rows={sampleRows} />
    );
    expect(screen.getByText('Danillo Boing')).toBeInTheDocument();
    expect(screen.getByText('Software Engineer @ Billor')).toBeInTheDocument();
  });

  it('should render every row label and value', () => {
    render(
      <VitalStatsCard name="Danillo Boing" subtitle="Software Engineer @ Billor" rows={sampleRows} />
    );
    for (const row of sampleRows) {
      expect(screen.getByText(row.label)).toBeInTheDocument();
      expect(screen.getByText(row.value)).toBeInTheDocument();
    }
  });

  it('should render labels in muted caption-uppercase typography', () => {
    render(
      <VitalStatsCard name="Danillo Boing" subtitle="Software Engineer @ Billor" rows={sampleRows} />
    );
    const label = screen.getByText('Location');
    expect(label.className).toMatch(/text-caption-uppercase/);
    expect(label.className).toMatch(/text-muted/);
  });
});
