import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { experiences } from '@/data/experience/experience';
import { Experience } from './Experience';

describe('Experience section', () => {
  it('should render every experience title', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    for (const exp of experiences) {
      expect(
        screen.getByRole('heading', { level: 3, name: new RegExp(exp.title.en, 'i') })
      ).toBeInTheDocument();
    }
  });

  it('should render section heading', () => {
    render(
      <I18nProvider>
        <Experience />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
