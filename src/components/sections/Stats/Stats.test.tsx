import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Stats } from './Stats';
import { statItems } from './stats-data';

describe('Stats', () => {
  it('should render every stat value', () => {
    render(
      <I18nProvider>
        <Stats />
      </I18nProvider>
    );
    for (const stat of statItems) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
    }
  });

  it('should render section heading from translations', () => {
    render(
      <I18nProvider>
        <Stats />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
