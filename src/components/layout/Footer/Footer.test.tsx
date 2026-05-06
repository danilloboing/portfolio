import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Footer } from './Footer';

describe('Footer', () => {
  it('should render copyright with current year', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it('should expose source-code link', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    expect(screen.getByRole('link', { name: /source|código/i })).toBeInTheDocument();
  });

  it('should render the updated label', () => {
    render(
      <I18nProvider>
        <Footer />
      </I18nProvider>
    );
    expect(screen.getByText(/updated|atualizado/i)).toBeInTheDocument();
  });
});
