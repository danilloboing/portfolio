import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { ExperienceCard } from './ExperienceCard';
import type { Experience } from '@/data/experience/experience.types';

const fixture: Experience = {
  id: 'test-co',
  company: 'TestCo',
  companyMeta: { pt: 'Equipe enxuta', en: 'Lean team' },
  location: { pt: 'Remote', en: 'Remote' },
  startDate: '2022-01',
  endDate: null,
  tiers: [
    {
      level: 'L2',
      title: { pt: 'Senior Engineer', en: 'Senior Engineer' },
      startDate: '2024-01',
      endDate: null,
      isCurrent: true,
      bullets: [{ pt: 'Liderou squad', en: 'Led squad' }],
    },
    {
      level: 'L1',
      title: { pt: 'Mid Engineer', en: 'Mid Engineer' },
      startDate: '2022-01',
      endDate: '2024-01',
      isCurrent: false,
      bullets: [{ pt: 'Construiu feature', en: 'Shipped feature' }],
    },
  ],
  stack: ['NestJS', 'PostgreSQL'],
};

function renderCard(): void {
  render(
    <I18nProvider>
      <ExperienceCard experience={fixture} />
    </I18nProvider>
  );
}

describe('ExperienceCard', () => {
  it('should render the company header', () => {
    renderCard();
    expect(screen.getByRole('heading', { level: 3, name: 'TestCo' })).toBeInTheDocument();
  });

  it('should render every tier title with its level accent', () => {
    renderCard();
    expect(screen.getByRole('heading', { level: 4, name: /Senior Engineer/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: /Mid Engineer/ })).toBeInTheDocument();
  });

  it('should render every tier date range', () => {
    renderCard();
    expect(screen.getByText(/2024-01 →/)).toBeInTheDocument();
    expect(screen.getByText(/2022-01 → 2024-01/)).toBeInTheDocument();
  });

  it('should render every stack badge', () => {
    renderCard();
    expect(screen.getByText('NestJS')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
  });
});
