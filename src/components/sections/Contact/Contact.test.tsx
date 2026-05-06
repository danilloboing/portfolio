import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { I18nProvider } from '@/i18n/I18nContext';
import { Contact } from './Contact';
import { contactLinks } from './contact-data';

describe('Contact section', () => {
  it('should render every contact link', () => {
    render(
      <I18nProvider>
        <Contact />
      </I18nProvider>
    );
    for (const link of contactLinks) {
      const matches = screen.getAllByRole('link');
      const found = matches.find((el) => el.getAttribute('href') === link.href);
      expect(found).toBeDefined();
      expect(found).toHaveAttribute('href', link.href);
    }
  });

  it('should render h2 heading', () => {
    render(
      <I18nProvider>
        <Contact />
      </I18nProvider>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
