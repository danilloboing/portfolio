import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nProvider, useI18n } from './I18nContext';

const STORAGE_KEY = 'portfolio.locale';

function Probe(): JSX.Element {
  const { locale, t, toggleLocale } = useI18n();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="cta">{t.hero.ctaPrimary}</span>
      <button onClick={toggleLocale}>toggle</button>
    </div>
  );
}

describe('I18nProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should default to en when navigator language is not pt', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
  });

  it('should default to pt when navigator language starts with pt', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
  });

  it('should restore locale from localStorage when valid', () => {
    window.localStorage.setItem(STORAGE_KEY, 'pt');
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
  });

  it('should toggle locale and persist to localStorage', async () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('en');

    await userEvent.click(screen.getByText('toggle'));

    expect(screen.getByTestId('locale')).toHaveTextContent('pt');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('pt');
  });

  it('should sync html lang attribute with locale', () => {
    vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(document.documentElement.lang).toBe('pt');
  });

  it('should throw when useI18n called outside provider', () => {
    function Outside(): JSX.Element {
      useI18n();
      return <div />;
    }
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {
      // suppress noise from React error boundary trace
    });
    expect(() => render(<Outside />)).toThrow(/I18nProvider/);
    consoleError.mockRestore();
  });
});
